import React from "react"
import { dataProvider } from "../provider/data"

export interface PageContainer {
  children: React.ReactNode
}

export type HeaderAction = {
  name: string
  method: () => void
}

export type DialogBody = {
  title: string;
  description: string;
  component?: React.ComponentType | undefined;
  buttonTitle?: string | undefined;
}

export interface HeaderContentContainer {
  title: string;
  description: string;
  actions?: HeaderAction[];
  dialog?: DialogBody[];
}

export interface dp {
  doctors: HeaderContentContainer;
  clinics: HeaderContentContainer;
}

export type DataKeys = keyof typeof dataProvider;


