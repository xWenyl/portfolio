import github from "pixelarticons/svg/github.svg?raw";
import linkedin from "pixelarticons/svg/linkedin.svg?raw";
import download from "pixelarticons/svg/download.svg?raw";
import mail from "pixelarticons/svg/mail.svg?raw";
import externalLink from "pixelarticons/svg/external-link.svg?raw";
import arrowRight from "pixelarticons/svg/arrow-right.svg?raw";
import code from "pixelarticons/svg/code.svg?raw";
import terminal from "pixelarticons/svg/terminal.svg?raw";
import open from "pixelarticons/svg/open.svg?raw";
import database from "pixelarticons/svg/database.svg?raw";
import robot from "pixelarticons/svg/robot.svg?raw";
import shoppingCart from "pixelarticons/svg/shopping-cart.svg?raw";

export const icons = {
  github,
  linkedin,
  download,
  mail,
  external: externalLink,
  "arrow-right": arrowRight,
  code,
  terminal,
  open,
  database,
  robot,
  "shopping-cart": shoppingCart,
} as const;

export type IconName = keyof typeof icons;
