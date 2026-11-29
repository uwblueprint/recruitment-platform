import type { Seeder } from "../umzug-seed";

// The positions each admin position recruits for
const POSITION_PERMISSIONS: Record<string, string[]> = {
  "VP Engineering": ["Project Lead", "Developer", "VP Engineering"],
  "VP Product": ["Product Manager", "VP Product"],
  "VP Design": ["Designer", "VP Design"],
  "President": ["President", "Director Lead"],
  "Director Lead": ["Director Lead", "Internal Director", "External Director"],
  "Internal Director": ["Internal Director"],
  "External Director": ["External Director"],
  "VP Scoping": ["VP Scoping"],
  "VP Talent": ["VP Talent"],
  "VP Finance": ["VP Finance"],
  "Content Strategist": ["Content Strategist"],
  "Graphic Designer": ["Graphic Designer"],
};

const ROWS = Object.entries(POSITION_PERMISSIONS).flatMap(
  ([adminPosition, managedPositions]) =>
    managedPositions.map((managedPosition) => ({
      admin_position: adminPosition,
      managed_position: managedPosition,
    })),
);

export const up: Seeder = async ({ context: sequelize }) => {
  await sequelize.getQueryInterface().bulkInsert(
    "position_permissions",
    ROWS.map((row) => ({
      ...row,
      createdAt: new Date(),
      updatedAt: new Date(),
    })),
  );
};

export const down: Seeder = async ({ context: sequelize }) => {
  await sequelize.getQueryInterface().bulkDelete("position_permissions", {
    admin_position: Object.keys(POSITION_PERMISSIONS),
  });
};
