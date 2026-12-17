import { DataType } from "sequelize-typescript";
import type { Migration } from "../umzug";

const TABLE_NAME = "position_permissions";

// Each row lets admins holding admin_position manage applicants for
// managed_position. A position can have several managers, so this is a join
// table rather than a column on positions.
export const up: Migration = async ({ context: sequelize }) => {
  await sequelize.getQueryInterface().createTable(TABLE_NAME, {
    admin_position: {
      type: DataType.STRING,
      allowNull: false,
      primaryKey: true,
      references: { model: "positions", key: "title" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    managed_position: {
      type: DataType.STRING,
      allowNull: false,
      primaryKey: true,
      references: { model: "positions", key: "title" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    createdAt: DataType.DATE,
    updatedAt: DataType.DATE,
  });
};

export const down: Migration = async ({ context: sequelize }) => {
  await sequelize.getQueryInterface().dropTable(TABLE_NAME);
};
