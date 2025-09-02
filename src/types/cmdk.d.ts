declare module "cmdk" {
  import * as React from "react";
  export const Command: React.ForwardRefExoticComponent<unknown> & {
    Input: React.ForwardRefExoticComponent<unknown>;
    List: React.ForwardRefExoticComponent<unknown>;
    Empty: React.ForwardRefExoticComponent<unknown>;
    Group: React.ForwardRefExoticComponent<unknown>;
    Separator: React.ForwardRefExoticComponent<unknown>;
    Item: React.ForwardRefExoticComponent<unknown>;
  };
}


