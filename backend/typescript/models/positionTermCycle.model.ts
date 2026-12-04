import { Column, DataType, Model, Table } from "sequelize-typescript";

/**
 * Tracks where one position is in the recruitment cycle for one term.
 * `step` indexes TERM_CYCLE_STEPS (see types/termSettings.ts). A position with
 * no row for a term is treated as step 0.
 */
@Table({ tableName: "position_term_cycles" })
export default class PositionTermCycle extends Model {
  @Column({ type: DataType.STRING, allowNull: false, primaryKey: true })
  term!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    primaryKey: true,
    references: { model: "positions", key: "title" },
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  position!: string;

  @Column({ type: DataType.INTEGER, allowNull: false, defaultValue: 0 })
  step!: number;

  @Column({ type: DataType.DATEONLY, allowNull: true })
  interview_start!: string | null;

  @Column({ type: DataType.DATEONLY, allowNull: true })
  interview_end!: string | null;
}
