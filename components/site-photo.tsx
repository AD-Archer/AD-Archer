import Image from 'next/image';

export default function SitePhoto({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    <figure className="relative left-1/2 my-10 h-[46vh] min-h-72 w-screen max-w-[100vw] -translate-x-1/2 overflow-hidden md:my-16 md:h-[62vh]">
      <Image src={src} alt={alt} fill priority={false} className="object-cover" sizes="100vw" />
    </figure>
  );
}
