<script setup>
import profilePhoto from '../img/profil/fotosaya.jpeg'

const instagram = {
  username: 'taofikmmd_',
  displayName: 'Taofik Muhammad Dimas',
  posts: '0',
  followers: '410',
  following: '182',
  url: 'https://www.instagram.com/taofikmmd_?gwpx=MXRwbTIwamx1ZnQ2bQ=='
}
</script>

<template>
  <section id="media" class="mx-auto max-w-6xl px-5 py-8">
    <div class="mb-6">
      <p class="text-xs font-bold uppercase tracking-wider" :style="{ color: 'var(--accent)' }">
        Media Sosial
      </p>
      <h2 class="gsap-word-reveal mt-1 text-2xl font-extrabold tracking-tight text-zinc-900">
        Terhubung & Ikuti
      </h2>
    </div>

    <div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      <article class="social-card flex flex-col justify-between rounded-3xl border border-zinc-900/12 bg-white p-6 shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-md">
        <div>
          <div class="flex items-center justify-between gap-2">
            <span
              class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold"
              :style="{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }"
            >
              <i class="bi bi-instagram" aria-hidden="true" />
              Instagram
            </span>
            <span class="text-[11px] font-semibold text-emerald-600">Aktif</span>
          </div>

          <div class="mt-5 flex items-center gap-3.5">
            <div
              class="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 p-0.5"
              :style="{ borderColor: 'var(--accent)' }"
            >
              <img
                :src="profilePhoto"
                :alt="`@${instagram.username}`"
                class="h-full w-full rounded-full object-cover"
              />
            </div>
            <div class="min-w-0">
              <h3 class="truncate text-base font-extrabold text-zinc-900">
                @{{ instagram.username }}
              </h3>
              <p class="truncate text-xs font-medium text-zinc-500">
                {{ instagram.displayName }}
              </p>
            </div>
          </div>

          <div class="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-[#FAF7F2] p-3 text-center">
            <div>
              <p class="text-sm font-extrabold text-zinc-900">{{ instagram.posts }}</p>
              <p class="text-[11px] font-medium text-zinc-500">Kiriman</p>
            </div>
            <div>
              <p class="text-sm font-extrabold text-zinc-900">{{ instagram.followers }}</p>
              <p class="text-[11px] font-medium text-zinc-500">Pengikut</p>
            </div>
            <div>
              <p class="text-sm font-extrabold text-zinc-900">{{ instagram.following }}</p>
              <p class="text-[11px] font-medium text-zinc-500">Diikuti</p>
            </div>
          </div>
        </div>

        <a
          :href="instagram.url"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:opacity-90 active:scale-[0.98]"
          :style="{ backgroundColor: 'var(--accent)' }"
        >
          <i class="bi bi-person-plus-fill" aria-hidden="true" />
          <span>Follow</span>
        </a>
      </article>

      <article class="social-card flex flex-col justify-between rounded-3xl border border-zinc-900/12 bg-white p-6 shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-md">
        <div>
          <div class="flex items-center justify-between gap-2">
            <span
              class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold"
              :style="{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }"
            >
              <i class="bi bi-whatsapp" aria-hidden="true" />
              WhatsApp
            </span>
            <span class="text-[11px] font-medium text-zinc-400">Direct Chat</span>
          </div>

          <div class="mt-5 flex items-center gap-3.5">
            <div class="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2] text-2xl text-emerald-600 border border-zinc-900/8">
              <i class="bi bi-whatsapp" aria-hidden="true" />
            </div>
            <div class="min-w-0">
              <h3 class="truncate text-base font-extrabold text-zinc-900">
                WhatsApp
              </h3>
              <p class="truncate text-xs font-medium text-zinc-500">
                Konsultasi & Diskusi Proyek
              </p>
            </div>
          </div>

          <p class="mt-4 text-xs leading-relaxed text-zinc-600 sm:text-sm">
            Hubungi langsung untuk diskusi kebutuhan website, kolaborasi UI, atau pertanyaan seputar proyek.
          </p>
        </div>

        <a
          href="#kontak"
          class="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-900/15 bg-[#FAF7F2] px-4 py-2.5 text-xs font-bold text-zinc-800 transition hover:bg-zinc-100 active:scale-[0.98]"
        >
          <i class="bi bi-chat-dots-fill" aria-hidden="true" />
          <span>Kirim Pesan</span>
        </a>
      </article>

      <article class="social-card flex flex-col justify-between rounded-3xl border border-zinc-900/12 bg-white p-6 shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-md">
        <div>
          <div class="flex items-center justify-between gap-2">
            <span
              class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold"
              :style="{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }"
            >
              <i class="bi bi-youtube" aria-hidden="true" />
              YouTube
            </span>
            <span class="text-[11px] font-medium text-zinc-400">Channel</span>
          </div>

          <div class="mt-5 flex items-center gap-3.5">
            <div class="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2] text-2xl text-red-600 border border-zinc-900/8">
              <i class="bi bi-youtube" aria-hidden="true" />
            </div>
            <div class="min-w-0">
              <h3 class="truncate text-base font-extrabold text-zinc-900">
                YouTube
              </h3>
              <p class="truncate text-xs font-medium text-zinc-500">
                Demo UI & Eksplorasi Web
              </p>
            </div>
          </div>

          <p class="mt-4 text-xs leading-relaxed text-zinc-600 sm:text-sm">
            Berbagi cuplikan demo proyek, eksperimen antarmuka web, dan dokumentasi pengembangan.
          </p>
        </div>

        <a
          href="https://www.youtube.com/"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-900/15 bg-[#FAF7F2] px-4 py-2.5 text-xs font-bold text-zinc-800 transition hover:bg-zinc-100 active:scale-[0.98]"
        >
          <i class="bi bi-play-circle-fill" aria-hidden="true" />
          <span>Lihat Channel</span>
        </a>
      </article>
    </div>
  </section>
</template>
