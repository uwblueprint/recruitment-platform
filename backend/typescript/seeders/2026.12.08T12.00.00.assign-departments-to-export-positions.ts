import type { Seeder } from "../umzug-seed";

// Titles from the Firebase export that create-departments left without a
// department. The term cycle emails find a position's Admins through it.
const POSITIONS_BY_DEPARTMENT = {
  engineering: ["Project Developer"],
  design: ["Product Designer"],
  community: ["VP Finance & Operations", "VP Project Scoping"],
};

export const up: Seeder = async ({ context: sequelize }) => {
  const queryInterface = sequelize.getQueryInterface();

  await Promise.all(
    Object.entries(POSITIONS_BY_DEPARTMENT).map(([department, titles]) =>
      queryInterface.bulkUpdate(
        "positions",
        { department },
        { title: titles, department: null },
      ),
    ),
  );
};

export const down: Seeder = async ({ context: sequelize }) => {
  await sequelize
    .getQueryInterface()
    .bulkUpdate(
      "positions",
      { department: null },
      { title: Object.values(POSITIONS_BY_DEPARTMENT).flat() },
    );
};
