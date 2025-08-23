import { Award, Box } from "lucide-react";
import { ComponentType, SVGProps } from "react";

type SidebarMenu = {
  title: string;
  url: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>
}

export const SIDEBAR_MENU_LIST: SidebarMenu[] = [
  {
    title: "Brand",
    url: "/brand",
    icon: Award
  },
  {
    title: "Product",
    url: "/product",
    icon: Box
  }
]