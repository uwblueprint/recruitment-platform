import { Column, DataType, Model, Table } from "sequelize-typescript";

@Table({ tableName: "position_permissions" })
export default class PositionPermission extends Model {
  @Column({
    type: DataType.STRING,
    allowNull: false,
    primaryKey: true,
    references: { model: "positions", key: "title" },
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  admin_position!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    primaryKey: true,
    references: { model: "positions", key: "title" },
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  managed_position!: string;
}
