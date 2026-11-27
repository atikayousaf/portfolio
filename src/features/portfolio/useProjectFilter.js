import { useMemo, useState } from 'react';

const ALL = 'All';

export function useProjectFilter(projects) {
  const [active, setActive] = useState(ALL);

  const categories = useMemo(
    () => [ALL, ...new Set(projects.map((project) => project.category))],
    [projects],
  );

  const visible =
    active === ALL ? projects : projects.filter((project) => project.category === active);

  return { categories, active, setActive, visible };
}
