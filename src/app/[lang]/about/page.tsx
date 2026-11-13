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
      work: 'Một ngày đi làm ở Hoang Phuc Thanh',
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
      work: 'A workday at Hoang Phuc Thanh',
      football: 'Weekends are for football',
    },
  },
} satisfies Record<Locale, unknown>

// Drop the photos into public/images/about/ with these names; a missing file simply isn't rendered.
const photoSrc = {
  work: '/images/about/work.jpg',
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
            Hiện tại mình làm full-stack ở Hoang Phuc Thanh, chủ yếu cho H-MMS, nền tảng quản lý bảo trì thiết bị y tế
            do mình tự thiết kế và phát triển. Mỗi bệnh viện, phòng khám có dữ liệu và quy trình riêng; kỹ sư nhận việc,
            sửa chữa, ghi báo cáo, còn khách hàng duyệt và theo dõi tiến độ. Hệ thống đã triển khai và đang được các kỹ
            sư sửa chữa thiết bị dùng hằng ngày, phục vụ các bệnh viện và phòng khám trên toàn quốc.
          </p>
          <p className="my-4">
            H-MMS chạy trên NestJS, PostgreSQL và React, cập nhật realtime qua WebSocket, deploy tự động bằng GitHub
            Actions. Theo một sản phẩm từ bản thiết kế tới lúc có người dùng thật dạy mình nhiều hơn bất kỳ khoá học
            nào.
          </p>
          <p className="my-4">
            Mình vào công ty từ tháng 6/2025 ở vị trí front-end, ba tháng sau chuyển sang full-stack.
          </p>
          <Photo src={photoSrc.work} caption={t.photos.work} />
          <p className="my-4">
            Ngoài giờ làm mình hay làm thêm vài{' '}
            <Link href={href('/projects')} className={linkClass}>
              dự án cá nhân
            </Link>{' '}
            để thử những thứ công việc chưa đụng tới, trang này cũng là một trong số đó.
          </p>

          <h2 className={h2Class}>{t.study}</h2>
          <p className="my-4">
            Mình học Công nghệ thông tin ở Cao đẳng Văn Lang Sài Gòn, và có một giải Ba ở Altair Engineering Challenge
            2025. Đi làm được một thời gian thì mình thấy kiến thức nền của mình còn mỏng, nên giờ vừa làm vừa học liên
            thông lên Đại học Công nghệ Kỹ thuật TP.HCM (HCMUTE). Không phải để lấy cái bằng cho đẹp, mà để đứng vững
            hơn trên con đường này.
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
            I currently work as a full-stack developer at Hoang Phuc Thanh, mostly on H-MMS, a medical equipment
            maintenance platform I designed and built. Each hospital or clinic has its own data and workflows; engineers
            take jobs, do the repairs and write the reports, while customers approve them and follow the progress. It is
            deployed and used every day by repair engineers serving hospitals and clinics across Vietnam.
          </p>
          <p className="my-4">
            H-MMS runs on NestJS, PostgreSQL and React, with real-time updates over WebSocket and automatic deploys
            through GitHub Actions. Following one product from a design to real users has taught me more than any
            course.
          </p>
          <p className="my-4">
            I joined the company in June 2025 as a front-end developer and moved to full-stack three months later.
          </p>
          <Photo src={photoSrc.work} caption={t.photos.work} />
          <p className="my-4">
            Outside of work I build a few{' '}
            <Link href={href('/projects')} className={linkClass}>
              side projects
            </Link>{' '}
            to try things my job doesn&apos;t touch yet, and this site is one of them.
          </p>

          <h2 className={h2Class}>{t.study}</h2>
          <p className="my-4">
            I studied Information Technology at Van Lang Sai Gon College, and picked up a 3rd prize at the Altair
            Engineering Challenge 2025. After some time on the job I saw how thin my fundamentals were, so now I work
            and study at the same time, continuing to a bachelor&apos;s degree at HCMUTE. Not for a nicer diploma, but
            to stand on firmer ground on this path.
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
