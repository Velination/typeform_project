// components/FieldIcon.tsx
import { Field } from "@/types/Field";
import {
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlinePencil,
  HiOutlineDocumentText,
  HiOutlineStar,
  HiOutlineCheckCircle,
  HiOutlineSelector,
  HiOutlineQuestionMarkCircle,
  HiOutlineLink,
  HiOutlineCalendar,
  HiOutlineUpload,
  HiOutlineClipboardList,
  HiOutlineCurrencyDollar,
  HiOutlineChartSquareBar,
  HiOutlineScale,
  HiOutlineViewGridAdd,
  HiOutlineUser,
  HiOutlineDocumentSearch,
  HiOutlineClipboardCheck,
  HiOutlineAdjustments,
  HiOutlineTemplate,
  HiOutlineInboxIn,
  HiOutlineIdentification,
  HiOutlineDocumentDuplicate,
} from "react-icons/hi";

type Props = { type: Field["type"]; className?: string };

export default function FieldIconToolIconMap({ type, className }: Props) {
  switch (type) {
    case "shortText":
      return <HiOutlinePencil className={className} />;
    case "longText":
      return <HiOutlineDocumentText className={className} />;
    case "email":
      return <HiOutlineMail className={className} />;
    case "phone":
      return <HiOutlinePhone className={className} />;
    case "rating":
      return <HiOutlineStar className={className} />;
    case "multipleChoice":
      return <HiOutlineCheckCircle className={className} />;
    case "dropdown":
      return <HiOutlineSelector className={className} />;
    case "yesNo":
      return <HiOutlineQuestionMarkCircle className={className} />;
    case "address":
      return <HiOutlineClipboardList className={className} />;
    case "website":
      return <HiOutlineLink className={className} />;
    case "pictureChoice":
      return <HiOutlineDocumentDuplicate className={className} />;
    case "legal":
      return <HiOutlineDocumentSearch className={className} />;
    case "checkbox":
      return <HiOutlineClipboardCheck className={className} />;
    case "netPromoterScore":
      return <HiOutlineScale className={className} />;
    case "opinionScale":
      return <HiOutlineChartSquareBar className={className} />;
    case "ranking":
      return <HiOutlineAdjustments className={className} />;
    case "matrix":
      return <HiOutlineTemplate className={className} />;
    case "number":
      return <HiOutlineInboxIn className={className} />;
    case "date":
      return <HiOutlineCalendar className={className} />;
    case "payment":
      return <HiOutlineCurrencyDollar className={className} />;
    case "fileUpload":
      return <HiOutlineUpload className={className} />;
    case "contactInfo":
      return <HiOutlineUser className={className} />;
    default:
      return <HiOutlineQuestionMarkCircle className={className} />;
  }
}
