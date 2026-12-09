import { DataType } from "sequelize-typescript";
import type { Migration } from "../umzug";

const TABLE_NAME = "position_term_cycles";

export const up: Migration = async ({ context: sequelize }) => {
  await sequelize.getQueryInterface().createTable(TABLE_NAME, {
    term: {
      type: DataType.STRING,
      allowNull: false,
      primaryKey: true,
    },
    position: {
      type: DataType.STRING,
      allowNull: false,
      primaryKey: true,
      references: {
        model: "positions",
        key: "title",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    step: {
      type: DataType.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    interview_start: {
      type: DataType.DATEONLY,
      allowNull: true,
    },
    interview_end: {
      type: DataType.DATEONLY,
      allowNull: true,
    },
    createdAt: DataType.DATE,
    updatedAt: DataType.DATE,
  });
};

export const down: Migration = async ({ context: sequelize }) => {
  await sequelize.getQueryInterface().dropTable(TABLE_NAME);
};
