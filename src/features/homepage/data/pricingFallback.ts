import { Pricing } from "@/types/index.type";

/**
 * Last known pricing from GET {API_URL}/admin/product, copied from the
 * page served on noovio.co.id on 2026-12-07 (backend data last updated
 * 2025-07-11). Used only when the pricing API fails, so the homepage still
 * builds and keeps showing pricing. Real API data takes over automatically
 * once the endpoint responds again.
 */
export const PRICING_FALLBACK: Pricing[] = [
  {
    id: 1,
    name: "Paket Dasar (Starter Plan)",
    sku: "starter-plan",
    short_description: "",
    description: "<ul><li>Implementasi chatbot untuk 1 departemen</li><li>Penyimpanan hingga 1.000 dokumen (2 GB)</li><li>Fitur pencarian & respon real-time</li><li>Termasuk onboarding awal</li><ul>",
    price: 3500000,
    status: "enable",
    type: "product",
    category: "monthly",
    is_visible: true,
    tax_rate: 0,
    attributes: {
      limit: {
        max_user: 0,
        document_size: 0,
        storage_limit: "2GB",
        upload_document: 0,
        monthly_chat_queries: 1500,
        daily_chat_queries_per_user: 20,
      },
      service: {
        tier: "starter",
        cycle_type: "monthly",
        cycle_period: 1,
      },
    },
    created_at: new Date("2025-07-11T11:36:55.051281+07:00"),
    updated_at: new Date("2025-07-11T11:36:55.051281+07:00"),
    OrderItems: null,
    Subscriptions: null,
  },
  {
    id: 2,
    name: "Paket Bisnis (Business Plan)",
    sku: "business-plan",
    short_description: "Menjadi 6,900,000/ bulan jika langsung berlangganan 1 tahun",
    description: "<ul><li>Integrasi ke seluruh divisi</li><li>Penyimpanan hingga 10.000 dokumen (20 GB)</li><li>Kustomisasi struktur informasi sesuai kebutuhan</li><li>Onboarding automation & laporan analytics bulanan</li><li>Termasuk training penggunaan tim</li><ul>",
    price: 8000000,
    status: "enable",
    type: "product",
    category: "monthly",
    is_visible: true,
    tax_rate: 0,
    attributes: {
      limit: {
        max_user: 0,
        document_size: 0,
        storage_limit: "20GB",
        upload_document: 0,
        monthly_chat_queries: 7500,
        daily_chat_queries_per_user: 50,
      },
      service: {
        tier: "business",
        cycle_type: "monthly",
        cycle_period: 1,
      },
    },
    created_at: new Date("2025-07-11T11:36:55.065195+07:00"),
    updated_at: new Date("2025-07-11T11:36:55.065195+07:00"),
    OrderItems: null,
    Subscriptions: null,
  },
  {
    id: 3,
    name: "Paket Enterprise (Enterprise Plan)",
    sku: "enterprise-plan",
    short_description: "Menjadi 25,000,000/ bulan jika langsung berlangganan 1 tahun",
    description: "<ul><li>Full custom AI model training (berbasis konten internal perusahaan)</li><li>Penyimpanan hingga 50.000 dokumen (100 GB)</li><li>Integrasi ke tools perusahaan (Slack, Teams, Notion, dll)</li><li>Dedicated support & pelatihan admin</li><li>Fitur multilingual (opsional)</li><ul>",
    price: 29000000,
    status: "enable",
    type: "product",
    category: "monthly",
    is_visible: true,
    tax_rate: 0,
    attributes: {
      limit: {
        max_user: 0,
        document_size: 0,
        storage_limit: "100GB",
        upload_document: 0,
        monthly_chat_queries: 30000,
        daily_chat_queries_per_user: 100,
      },
      service: {
        tier: "business",
        cycle_type: "monthly",
        cycle_period: 1,
      },
    },
    created_at: new Date("2025-07-11T11:36:55.067864+07:00"),
    updated_at: new Date("2025-07-11T11:36:55.067864+07:00"),
    OrderItems: null,
    Subscriptions: null,
  },
];
