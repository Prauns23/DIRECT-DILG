import folderBack from "../../assets/SVGs/Folder-back.svg";
import folderFront from "../../assets/SVGs/Folder-front.svg";
import paper1 from "../../assets/SVGs/paper-1.svg";
import paper2 from "../../assets/SVGs/paper-2.svg";
import paper3 from "../../assets/SVGs/paper-3.svg";

// Positions come from Figma (the folder frame is 526 x 524), converted to %.
// "no" links each paper to a feature number. Swap them if you want a different order.
const papers = [
  {
    no: "03",
    src: paper3,
    label: "Approval Workflow",
    pos: "left-[2.85%] top-[22.71%] w-[54.36%] z-10",
  },
  {
    no: "02",
    src: paper2,
    label: "Task Assignment",
    pos: "left-[19.64%] top-[18.45%] w-[54.36%] z-[11]",
  },
  {
    no: "01",
    src: paper1,
    label: "Document Registry",
    pos: "left-[34.89%] top-[10.09%] w-[61.09%] z-[12]",
  },
];

export default function FolderIllustration({ onSelect }) {
  return (
    <div className="relative mx-auto aspect-[526/524] w-full max-w-[526px]">
      {/* Back panel */}
      <img
        src={folderBack}
        alt=""
        aria-hidden="true"
        className="absolute top-[19.66%] left-0 z-0 w-full"
      />

      {/* Clickable papers */}
      {papers.map((p) => (
        <button
          key={p.no}
          type="button"
          aria-label={`Open ${p.label}`}
          onClick={() => onSelect(p.no)}
          className={`absolute cursor-pointer transition-transform duration-300 hover:-translate-y-3 focus-visible:-translate-y-3 focus-visible:outline-2 focus-visible:outline-white ${p.pos}`}
        >
          <img src={p.src} alt="" className="block w-full" />
        </button>
      ))}

      {/* Folder front (includes the bottom tab) */}
      <img
        src={folderFront}
        alt=""
        aria-hidden="true"
        className="absolute top-[23.85%] left-0 z-20 w-full"
      />
    </div>
  );
}
