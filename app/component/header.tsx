import HeaderItem from "./headerItem";

export default function Header() {
  return (
    <div className="bg-[#1D1D1F] text-[12px] text-[rgba(255,255,255,.8)] py-3  ">
      <ul className="flex gap-10 items-center justify-center ">
        <HeaderItem />
      </ul>
    </div>
  );
}
