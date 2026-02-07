import { prisma } from "../../commons/prisma";
import { ErrorException } from "../../commons/utils";
import {
  GetInventoriesDto,
  GetReportInventoryDto,
  UpdateInventoryDto,
} from "./inventory.dto";

export const inventoryService = {
  async getInventories(dto: GetInventoriesDto) {
    const { page, limit } = dto;
    const skip = (page - 1) * limit;

    const [items, total] = await prisma.$transaction([
      prisma.product.findMany({
        skip,
        take: Number(limit),
        select: {
          id: true,
          name: true,
          stock: true,
          category: {
            select: {
              id: true,
              name: true,
            },
          },
        },
        orderBy: {
          id: "asc",
        },
      }),
      prisma.product.count(),
    ]);

    return {
      items,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  },
  async getReportInventory(dto: GetReportInventoryDto) {
    const { page, limit, product_id, action, start_date, end_date } = dto;

    const skip = (page - 1) * limit;

    const where: any = {};

    if (product_id) {
      where.product_id = Number(product_id);
    }

    if (action) {
      where.action = action;
    }

    if (start_date || end_date) {
      where.createdAt = {
        ...(start_date && { gte: new Date(start_date) }),
        ...(end_date && { lte: new Date(end_date) }),
      };
    }

    const [items, total] = await prisma.$transaction([
      prisma.stock_log.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: {
          createdAt: "desc",
        },
        include: {
          product: {
            select: {
              id: true,
              name: true,
              category: {
                select: {
                  id: true,
                  name: true,
                },
              },
            },
          },
        },
      }),
      prisma.stock_log.count({ where }),
    ]);

    return {
      items,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  },
  async updateInventory(dto: UpdateInventoryDto) {
    const { product_id, action, quantity, note } = dto;

    const result = await prisma.$transaction(
      async (trx) => {
        type LockedProduct = {
          id: number;
          stock: number;
        };

        // Lock product row to prevent concurrent stock updates
        const products = await trx.$queryRaw<LockedProduct[]>`
          SELECT id, stock
          FROM "product"
          WHERE id = ${product_id}
          FOR UPDATE
      `;

        const getProduct = products[0];

        if (!getProduct) {
          throw new ErrorException("PRODUCT_NOT_FOUND", 404);
        }

        let stockAfter = getProduct.stock;

        switch (action) {
          case "IN":
            stockAfter += quantity;
            break;

          case "OUT":
            if (getProduct.stock < quantity) {
              throw new ErrorException("INSUFFICIENT_STOCK", 400);
            }
            stockAfter -= quantity;
            break;

          case "ADJUST":
            stockAfter += quantity;
            if (stockAfter < 0) {
              throw new ErrorException("INVALID_ADJUSTMENT", 400);
            }
            break;

          default:
            throw new ErrorException("INVALID_ACTION", 400);
        }

        const updatedProduct = await trx.product.update({
          where: { id: product_id },
          data: {
            stock: stockAfter,
          },
        });

        await trx.stock_log.create({
          data: {
            product_id: getProduct.id,
            action,
            quantity,
            stockBefore: getProduct.stock,
            stockAfter,
            note,
          },
        });

        return updatedProduct;
      },
      {
        isolationLevel: "Serializable",
      },
    );

    return result;
  },
};
