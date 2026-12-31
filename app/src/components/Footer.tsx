export default function Footer() {
  return (
    <footer className="border-t border-line py-[25px]">
      <div className="mx-auto flex w-[min(1160px,calc(100%_-_48px))] items-center justify-between gap-5 text-[10px] text-muted w800:w-[min(100%_-_32px,620px)] w520:flex-col w520:items-start">
        <span>© {new Date().getFullYear()} Mahmoud Elsayed</span>

        <span>Designed &amp; built with intention.</span>

        <a href="#home" className="font-bold text-ink">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
