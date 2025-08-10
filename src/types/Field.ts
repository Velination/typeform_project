export type FieldType =
  | "shortText"
  | "longText"
  | "email"
  | "phone"
  | "contactInfo"
  | "address"
  | "website"
  | "multipleChoice"
  | "dropdown"
  | "pictureChoice"
  | "yesNo"
  | "legal"
  | "checkbox"
  | "netPromoterScore"
  | "opinionScale"
  | "rating"
  | "ranking"
  | "matrix"
  | "number"
  | "date"
  | "payment"
  | "fileUpload";

export interface FieldCondition {
  fieldId: string;
  value: string;
  action: "show" | "hide";
}

export type RatingStyle = "stars" | "scale";

export interface Field {
  id: string;
  type: FieldType;
  label: string;
  required: boolean;
  options?: string[]; // for choice-based fields
  value?: string;
  description?: string;
  defaultValue?: string;
  condition?: FieldCondition;
  ratingStyle?: RatingStyle;
  ratingType?: string;
   question?: string; 
  // You can also extend this with more specific fields later
};




