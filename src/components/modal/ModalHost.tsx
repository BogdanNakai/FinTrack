import { useContext } from "react";
import { ModalContext } from "@/context/ModalContext/useModalContext";
import ModalAddTrans from "./ModalAddTrans";
import ModalAddBudget from "./ModalAddBudget";
import ModalAddGoal from "./ModalAddGoal";
import ModalAddFunds from "./ModalAddFunds";

const ModalHost = () => {
  const { entity } = useContext(ModalContext);

  if (entity === "transaction") return <ModalAddTrans />;
  if (entity === "budget") return <ModalAddBudget />;
  if (entity === "goal") return <ModalAddGoal />;
  if (entity === "goalFunds") return <ModalAddFunds />;

  return null;
};

export default ModalHost;
