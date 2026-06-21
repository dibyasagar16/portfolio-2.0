export default function Loader({fadeOut}) {
  return (
    <div
      className={`
      fixed
      inset-0
      bg-black
      z-[99999]
      flex
      items-center
      justify-center
      ${fadeOut ? "opacity-0" : "opacity-100"}
      `}
    >
      <div className="flex gap-5">

        <div
          className="
          w-7
          h-7
          rounded-full
          bg-purple-500
          loader-dot
          "
        />

        <div
          className="
          w-7
          h-7
          rounded-full
          bg-purple-500
          loader-dot
          [animation-delay:0.15s]
          "
        />

        <div
          className="
          w-7
          h-7
          rounded-full
          bg-purple-500
          loader-dot
          [animation-delay:0.3s]
          "
        />

        <div
          className="
          w-7
          h-7
          rounded-full
          bg-purple-500
          loader-dot
          [animation-delay:0.45s]
          "
        />

      </div>
    </div>
  );
}