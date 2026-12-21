import type { Locale } from '@/i18n/config'

export interface ProjectDetails {
  paragraphs: string[]
  highlights: string[]
}

// Projects shown on the home and projects pages, newest first
export interface Project {
  // URL segment of the detail page: /projects/<slug>
  slug: string
  title: string
  description: Record<Locale, string>
  image: string
  technologies: string[]
  // Main page of the project (live site or repository)
  link: string
  // Optional Dribbble shot
  dribbble?: string
  // Longer write-up for the detail page
  details?: Record<Locale, ProjectDetails>
  // Phone screenshot shown on the detail page
  screenshot?: { src: string; width: number; height: number }
}

export const getProject = (slug: string) => projects.find((project) => project.slug === slug)

export const displayUrl = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

export const projects: Project[] = [
  {
    slug: 'xego',
    title: 'Xego',
    description: {
      vi: 'Nền tảng giao hàng và đặt xe ôm cho vùng quê, đang chạy thử ở xã Ba Tri, Vĩnh Long.',
      en: 'Delivery and motorbike-taxi platform for rural towns, on trial in Ba Tri, Vinh Long.',
    },
    image: '/images/Xego.webp',
    technologies: ['Go', 'PostgreSQL', 'PostGIS', 'Redis', 'Next.js', 'React', 'Flutter', 'Docker'],
    link: 'https://xego.com.vn/',
    screenshot: { src: '/images/Xego-app.jpg', width: 1170, height: 2376 },
    details: {
      vi: {
        paragraphs: [
          'Xego giúp bà con trong xã đặt đồ từ tiệm quen và được giao tận nhà, trả tiền mặt khi nhận. Giá ship hiện rõ trước khi đặt. Mình làm một mình, từ backend, web tới app.',
          'Hệ thống gồm một backend Go (modular monolith), web đặt hàng cho khách, web cho cửa hàng, trang quản trị, trang giới thiệu và các app Flutter cho tài xế, cửa hàng, khách.',
        ],
        highlights: [
          'Vị trí tài xế theo thời gian thực qua WebSocket và Redis GEO.',
          'Điều phối bằng hàng đợi River trên Postgres: mời lần lượt người gần nhất rồi nới bán kính.',
          'Chạy giả lập 1.000 tài xế và 200 khách: p99 tới lời mời đầu tiên là 164 ms.',
          'Hợp đồng API viết bằng OpenAPI, sinh code cho cả backend và web.',
        ],
      },
      en: {
        paragraphs: [
          'Xego lets people in a rural commune order from the shops they know and get it delivered to their door, paying cash on arrival. The delivery fee is shown before ordering. I build it on my own, from the backend to the web and mobile apps.',
          'It is made of a Go backend (modular monolith), a food ordering site, a merchant web app, an admin panel, a landing page and Flutter apps for drivers, merchants and customers.',
        ],
        highlights: [
          'Live driver locations over WebSocket and Redis GEO.',
          'Dispatch on River, a Postgres job queue: offers go to the nearest driver first, then the radius widens.',
          'Simulated with 1,000 drivers and 200 customers: 164 ms p99 to the first offer.',
          'The API contract is written in OpenAPI and generates code for both backend and web.',
        ],
      },
    },
  },
  {
    slug: 'portfolio',
    title: 'Portfolio',
    description: {
      vi: 'Chính trang web bạn đang xem.',
      en: "This website you're looking at.",
    },
    image: '/images/Porfolio.png',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    link: 'https://haismile.dev/',
    details: {
      vi: {
        paragraphs: [
          'Trang cá nhân kiêm blog của mình, có tiếng Việt và tiếng Anh. Bố cục tập trung vào chữ để đọc thoải mái.',
        ],
        highlights: [
          'Blog viết bằng Markdown, tô màu code bằng Shiki, có RSS và sitemap.',
          'Khung chat dùng Firebase.',
          'Form liên hệ chặn spam bằng honeypot, kiểm tra thời gian điền và Cloudflare Turnstile.',
        ],
      },
      en: {
        paragraphs: [
          'My personal site and blog, in Vietnamese and English, with a text-first layout that is easy to read.',
        ],
        highlights: [
          'Markdown blog with Shiki code highlighting, RSS and a sitemap.',
          'Chat panel backed by Firebase.',
          'Contact form that blocks spam with a honeypot, a fill-time check and Cloudflare Turnstile.',
        ],
      },
    },
  },
  {
    slug: 'lumiweb',
    title: 'LUMIweb E-commerce',
    description: {
      vi: 'Web thương mại điện tử bán kính mắt, có trang quản trị.',
      en: 'E-commerce web app with an admin dashboard.',
    },
    image: '/images/Lumi.png',
    technologies: ['Next.js', 'React', 'NestJS', 'Prisma', 'PostgreSQL', 'MinIO', 'Redis'],
    link: 'https://lumieyewear.vn/',
    details: {
      vi: {
        paragraphs: [
          'Cửa hàng kính mắt online gồm web bán hàng, trang quản trị và API riêng. Web bán hàng dùng Next.js 15, API viết bằng NestJS với Prisma và PostgreSQL.',
        ],
        highlights: [
          'Giỏ hàng, danh sách yêu thích, mã giảm giá và đánh giá sản phẩm.',
          'Phí giao hàng theo khu vực.',
          'Tích hợp thanh toán SePay.',
          'Ảnh lưu trên MinIO, dùng thêm Redis ở phía API.',
        ],
      },
      en: {
        paragraphs: [
          'An online eyewear store made of a storefront, an admin panel and its own API. The storefront runs on Next.js 15; the API is NestJS with Prisma and PostgreSQL.',
        ],
        highlights: [
          'Cart, wishlist, coupons and product reviews.',
          'Shipping fees by zone.',
          'SePay payment integration.',
          'Images on MinIO, with Redis on the API side.',
        ],
      },
    },
  },
  {
    slug: 'clicon',
    title: 'Clicon - eCommerce Store',
    description: {
      vi: 'Cửa hàng online bán thiết bị điện tử và công nghệ.',
      en: 'Online e-commerce store for electronics and technology devices.',
    },
    image: '/images/ecommerce.png',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://ecommerce.haismile.dev/',
    details: {
      vi: {
        paragraphs: [
          'Giao diện sàn thương mại điện tử dựng theo một mẫu Figma Community, chỉ dùng HTML, CSS và JavaScript thuần.',
        ],
        highlights: [
          'Đủ các trang: trang chủ, cửa hàng, chi tiết sản phẩm, giỏ hàng, thanh toán, tài khoản và 404.',
          'Bố cục bằng Flexbox và CSS Grid, hiển thị tốt trên nhiều cỡ màn hình.',
        ],
      },
      en: {
        paragraphs: [
          'An eCommerce marketplace front end built from a Figma Community template with plain HTML, CSS and JavaScript.',
        ],
        highlights: [
          'Home, shop, product, cart, checkout, account and 404 pages.',
          'Flexbox and CSS Grid layouts that adapt to different screen sizes.',
        ],
      },
    },
  },
  {
    slug: 'h-task',
    title: 'H-Task',
    description: {
      vi: 'Quản lý công việc nhóm theo bảng Kanban, có cả web và app di động.',
      en: 'Team task management with Kanban boards, on web and mobile.',
    },
    image: '/images/H-task-board.png',
    screenshot: { src: '/images/H-task-mobile.png', width: 540, height: 1102 },
    technologies: ['React', 'TypeScript', 'Laravel', 'MySQL', 'Flutter'],
    link: 'https://github.com/haismile9/h-task-quan-ly-cong-viec',
    details: {
      vi: {
        paragraphs: [
          'Ứng dụng quản lý công việc nhóm theo kiểu Trello. Web React và app Flutter dùng chung một REST API viết bằng Laravel.',
        ],
        highlights: [
          'Kéo thả thẻ giữa các cột, giao nhiều người, đặt hạn chót và bình luận.',
          'Mời thành viên qua email, kể cả người chưa có tài khoản.',
          'Lịch kế hoạch, mục việc của tôi và trang tổng quan tiến độ.',
          'Email nhắc việc sắp đến hạn được gửi tự động mỗi sáng.',
        ],
      },
      en: {
        paragraphs: [
          'A Trello-style team task manager. A React web app and a Flutter mobile app share one Laravel REST API.',
        ],
        highlights: [
          'Drag cards between lists, assign several people, set due dates and comment.',
          'Invite members by email, even before they have an account.',
          'Planner calendar, my-tasks view and a progress dashboard.',
          'Automatic morning emails for tasks that are due soon.',
        ],
      },
    },
  },
  {
    slug: 'social-media-app',
    title: 'Social Media App',
    description: {
      vi: 'Ứng dụng mạng xã hội thời gian thực, có chat và đăng bài.',
      en: 'Real-time social media app with chat and posts.',
    },
    image: '/images/Social_media_app.png',
    technologies: ['Flutter', 'Firebase'],
    link: 'https://github.com/haismile9/social_media_app',
  },
  {
    slug: 'cellphones-app',
    title: 'Cellphones App',
    description: {
      vi: 'Ứng dụng bán điện thoại trên Android, backend viết bằng PHP và MySQL.',
      en: 'Mobile e-commerce app for Android with a PHP & MySQL backend.',
    },
    image: '/images/Cellphone.png',
    technologies: ['Java', 'PHP', 'MySQL'],
    link: 'https://github.com/haismile9/Cellphones_app',
  },
]
