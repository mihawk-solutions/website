import type { ChangeEventHandler, FocusEventHandler, ReactNode } from "react";
import type { ContactProjectType } from "@/Types";
import type {
  ContactField,
  ContactFormStatus,
  ContactLineItem,
  ContactSubmitHandler,
  ProjectTypeOption,
} from "../../types";

export interface ContactLineListProps {
  items: ContactLineItem[];
}

export interface WhatsAppButtonProps {
  url: string | null;
}

export interface ContactIntroProps {
  whatsappUrl: string | null;
  lines: ContactLineItem[];
}

export interface ContactFormProps {
  onSubmit?: ContactSubmitHandler;
}

export interface FormStatusProps {
  status: ContactFormStatus;
}

export interface FormFieldRootProps {
  field: ContactField;
  label: string;
  error?: string;
  span?: "half" | "full";
  children: ReactNode;
}

export interface FormFieldMeta {
  id: string;
  name: ContactField;
  errorId: string;
  error?: string;
}

export interface FormInputProps {
  type: "text" | "email";
  autoComplete: string;
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
  onBlur: FocusEventHandler<HTMLInputElement>;
}

export interface FormSelectProps {
  value: string;
  options: ProjectTypeOption[];
  onChange: ChangeEventHandler<HTMLSelectElement>;
  onBlur: FocusEventHandler<HTMLSelectElement>;
}

export interface FormTextAreaProps {
  value: string;
  onChange: ChangeEventHandler<HTMLTextAreaElement>;
  onBlur: FocusEventHandler<HTMLTextAreaElement>;
}

export interface MultiSelectProps {
  options: ProjectTypeOption[];
  value: ContactProjectType[];
  onToggle: (type: ContactProjectType) => void;
}

export interface MultiSelectChipListProps {
  options: ProjectTypeOption[];
  onRemove: (type: ContactProjectType) => void;
}

export interface MultiSelectChipRemoveProps {
  onRemove: (type: ContactProjectType) => void;
}

export interface MultiSelectOptionListProps {
  options: ProjectTypeOption[];
  selected: ContactProjectType[];
  onToggle: (type: ContactProjectType) => void;
}

export interface MultiSelectOptionCheckboxProps {
  checked: boolean;
  onToggle: (type: ContactProjectType) => void;
}
