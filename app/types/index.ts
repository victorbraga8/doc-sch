import React from "react"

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

