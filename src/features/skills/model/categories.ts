import type { SkillCatalogItem } from "@/entities/skill/skills.type";
import type { BackendCategory } from "../api/skills.api.type";
export function flattenCategories(tree: BackendCategory[]) {
  const result = new Map<string, BackendCategory>();
  function visit(nodes: BackendCategory[]) {
    for (const node of nodes) {
      result.set(node.id, node);
      if (node.children?.length) visit(node.children);
    }
  }
  visit(tree);
  return Array.from(result.values());
}

export function activeCategories(categories: BackendCategory[], skills: SkillCatalogItem[]) {
  const lookup = new Map(categories.map((item) => [item.id, item]));
  const active = new Set<string>();
  for (const skill of skills) {
    let current = lookup.get(skill.categoryId);
    while (current && !active.has(current.id)) {
      active.add(current.id);
      current = current.parent_id ? lookup.get(current.parent_id) : undefined;
    }
  }
  return categories.filter((item) => active.has(item.id));
}
