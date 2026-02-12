import type { ReactNode } from "react";

type FormSelectProps = {
  children: ReactNode;
};

const FormSelect = ({ children, ...rest }: FormSelectProps) => {
  return (
    <select className="w-full rounded-md border px-3 py-2" {...rest}>
      {children}
    </select>
  );
};

export default FormSelect;
