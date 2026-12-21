import { existsSync } from 'node:fs'
import path from 'node:path'
import Image from 'next/image'
import Link from 'next/link'
import { localePath, type Locale } from '@/i18n/config'

const linkClass = 'text-classic-accent underline underline-offset-2 hover:no-underline'
const h2Class = 'text-2xl font-bold leading-snug mt-10 mb-3'

const copy = {
  vi: {
    title: 'Giới thiệu',
    subtitle: 'Full-stack Developer ở TP. Hồ Chí Minh',
    work: 'Hiện tại mình làm gì',
    study: 'Chuyện học',
    blog: 'Về blog này',
    life: 'Ngoài code',
    resume: 'CV',
    photos: {
      football: 'Cuối tuần thì ra sân',
    },
  },
  en: {
    title: 'About',
    subtitle: 'Full-stack Developer based in Ho Chi Minh City, Vietnam',
    work: 'What I do now',
    study: 'School',
    blog: 'About this blog',
    life: 'Outside of code',
    resume: 'Resume',
    photos: {
      football: 'Weekends are for football',
    },
  },
} satisfies Record<Locale, unknown>

// Drop the photos into public/images/about/ with these names; a missing file simply isn't rendered.
const photoSrc = {
  football: '/images/about/football.jpg',
}

function Photo({ src, caption }: { src: string; caption: string }) {
  if (!existsSync(path.join(process.cwd(), 'public', src))) return null
  return (
    <figure className="my-8">
      <Image
        src={src}
        alt={caption}
        width={0}
        height={0}
        sizes="(min-width: 768px) 840px, 100vw"
        className="h-auto w-full rounded-sm"
      />
      <figcaption className="mt-2 text-center text-sm italic text-ink-muted">{caption}</figcaption>
    </figure>
  )
}

export default function AboutPage({ params }: { params: { lang: Locale } }) {
  const { lang } = params
  const t = copy[lang]
  const href = (p: string) => localePath(lang, p)

  return (
    <>
      <header className="mb-8">
        <Image
          src="/images/Smile_logo.png"
          alt="Smile logo"
          width={88}
          height={88}
          className="float-right ml-4 mb-2 h-[88px] w-[88px] object-contain xl:hidden"
          priority
        />
        <h1 className="text-4xl font-bold leading-tight">{t.title}</h1>
        <p className="mt-2 font-bold">{t.subtitle}</p>
      </header>

      {lang === 'vi' ? (
        <>
          <p className="my-4">
            Chào bạn, mình là Nguyễn Hồng Hải, full-stack developer ở TP. Hồ Chí Minh và là tác giả của blog này.
          </p>

          <h2 className={h2Class}>{t.work}</h2>
          <p className="my-4">
            Mình là full-stack developer, chủ yếu làm với NestJS, React, Next.js và PostgreSQL.
          </p>
          <p className="my-4">
            Mình thích nhất những dự án về tracking: theo dõi vị trí, trạng thái và tiến độ theo thời gian thực. Ví dụ
            như{' '}
            <Link href={href('/projects/xego')} className={linkClass}>
              Xego
            </Link>
            , nơi vị trí tài xế được cập nhật liên tục qua WebSocket.
          </p>
          <p className="my-4">
            Mình hay làm{' '}
            <Link href={href('/projects')} className={linkClass}>
              dự án cá nhân
            </Link>{' '}
            để thử những thứ mới, trang này cũng là một trong số đó.
          </p>

          <h2 className={h2Class}>{t.study}</h2>
          <p className="my-4">
            Mình hiện là sinh viên Đại học Công nghệ Kỹ thuật TP.HCM (HCMUTE), và có một giải Ba ở Altair Engineering
            Challenge 2025.
          </p>

          <h2 className={h2Class}>{t.blog}</h2>
          <p className="my-4">
            Cái làm mình mê code là những lúc học được một thứ mới và hiểu ra nó vận hành thế nào: logic chạy ra sao, vì
            sao viết vầy mà không viết kia. Mấy khoảnh khắc &ldquo;à, ra là vậy&rdquo; đó là thứ giữ mình lại với nghề.{' '}
            <Link href={href('/blog')} className={linkClass}>
              Blog
            </Link>{' '}
            này để ghi lại chúng, viết lại cho dễ hiểu nhất có thể.
          </p>

          <h2 className={h2Class}>{t.life}</h2>
          <p className="my-4">
            Mình lớn lên ở quê, và may mắn được ba mẹ cho tiếp xúc với máy tính sớm hơn bạn bè cùng trang lứa. Như hầu
            hết thằng con nít có máy tính hồi đó, mình dùng nó để… chơi game. Warcraft, Half-Life 2, Đột Kích, FIFA
            Online 3, 3Q, chơi đủ hết.
          </p>
          <p className="my-4">Giờ thì ngoài giờ làm, mình đá bóng, tập gym, đánh guitar, và nghe podcast.</p>
          <Photo src={photoSrc.football} caption={t.photos.football} />

          <h2 className={h2Class}>{t.resume}</h2>
          <p className="my-4">
            Nếu bạn cần bản đầy đủ, có thể{' '}
            <a href="/CV/FullStack.pdf" target="_blank" rel="noopener noreferrer" className={linkClass}>
              tải CV của mình (PDF)
            </a>
            , hoặc liên hệ qua{' '}
            <Link href={href('/contact')} className={linkClass}>
              trang liên hệ
            </Link>
            .
          </p>
        </>
      ) : (
        <>
          <p className="my-4">
            Hi, I&apos;m Nguyen Hong Hai, a full-stack developer in Ho Chi Minh City and the author of this blog.
          </p>

          <h2 className={h2Class}>{t.work}</h2>
          <p className="my-4">
            I&apos;m a full-stack developer, mostly working with NestJS, React, Next.js and PostgreSQL.
          </p>
          <p className="my-4">
            What I enjoy most is tracking projects: following location, status and progress in real time. One example
            is{' '}
            <Link href={href('/projects/xego')} className={linkClass}>
              Xego
            </Link>
            , where driver locations are updated live over WebSocket.
          </p>
          <p className="my-4">
            I often build{' '}
            <Link href={href('/projects')} className={linkClass}>
              side projects
            </Link>{' '}
            to try new things, and this site is one of them.
          </p>

          <h2 className={h2Class}>{t.study}</h2>
          <p className="my-4">
            I&apos;m currently a student at HCMC University of Technology and Engineering (HCMUTE), and I picked up a
            3rd prize at the Altair Engineering Challenge 2025.
          </p>

          <h2 className={h2Class}>{t.blog}</h2>
          <p className="my-4">
            What made me fall for coding is the moment I learn something new and understand how it works: how the logic
            flows, why you write it this way and not that way. Those &ldquo;oh, so that&apos;s how it works&rdquo;
            moments are what keep me in this field. The{' '}
            <Link href={href('/blog')} className={linkClass}>
              blog
            </Link>{' '}
            is where I write them down, as simply as I can (in Vietnamese).
          </p>

          <h2 className={h2Class}>{t.life}</h2>
          <p className="my-4">
            I grew up in the countryside, and I was lucky that my parents let me use a computer earlier than most kids
            my age. Like pretty much every kid with a computer back then, I used it to… play games. Warcraft, Half-Life
            2, CrossFire, FIFA Online 3, 3Q, I played them all.
          </p>
          <p className="my-4">
            These days, outside of work, I play football, go to the gym, play the guitar, and listen to podcasts.
          </p>
          <Photo src={photoSrc.football} caption={t.photos.football} />

          <h2 className={h2Class}>{t.resume}</h2>
          <p className="my-4">
            For the full version, you can{' '}
            <a href="/CV/FullStack.pdf" target="_blank" rel="noopener noreferrer" className={linkClass}>
              download my CV as a PDF
            </a>
            , or reach me through the{' '}
            <Link href={href('/contact')} className={linkClass}>
              contact page
            </Link>
            .
          </p>
        </>
      )}
    </>
  )
}
