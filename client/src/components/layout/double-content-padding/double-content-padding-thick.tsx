import { ReactNode } from "react";

interface Props {
  children: ReactNode
}

export default function DoubleContentPadding({ children }: Props) {
  return <div className="px-4 lg:px-80 flex flex-col gap-5">{children}</div>;
}
