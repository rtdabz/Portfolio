export type DesignToolIconKey = "figma" | "autocad" | "sketchup" | "replit";

export interface DesignToolItem {
  id: DesignToolIconKey;
  name: string;
  focus: string;
}

export interface DesignToolGroup {
  category: string;
  tools: readonly DesignToolItem[];
}

export interface DesignToolsData {
  heading: string;
  description: string;
  groups: readonly DesignToolGroup[];
}

export const DESIGN_TOOLS: DesignToolsData = {
  heading: "Design & Technical Tools",
  description:
    "Tools I use for interface design, technical drafting, 3D modeling, and cloud development.",
  groups: [
    {
      category: "UI/UX Design",
      tools: [
        {
          id: "figma",
          name: "Figma",
          focus: "Interface Design, Wireframing, and Prototyping",
        },
      ],
    },
    {
      category: "CAD & 3D Modeling",
      tools: [
        {
          id: "autocad",
          name: "AutoCAD",
          focus: "Technical Drafting and Computer-Aided Design",
        },
        {
          id: "sketchup",
          name: "SketchUp",
          focus: "3D Modeling and Visualization",
        },
      ],
    },
    {
      category: "Development Tools",
      tools: [
        {
          id: "replit",
          name: "Replit",
          focus: "Cloud IDE and Development Environment",
        },
      ],
    },
  ],
};
