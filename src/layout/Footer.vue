<template>
  <footer class="bg-slate-100 text-slate-900 mt-16 border-t border-slate-200">
    <div class="container mx-auto px-4 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <!-- About -->
        <div>
          <div class="flex items-center space-x-2 mb-4">
            <div class="w-10 h-10 bg-primary-700 border border-primary-600/20 rounded-xl flex items-center justify-center">
              <span class="font-black text-white text-lg tracking-tight">S</span>
            </div>
            <h3 class="text-lg font-bold text-slate-900">Scholarship Portal</h3>
          </div>
          <p class="text-slate-500 text-sm">
            {{ $t('home.description') }}
          </p>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="text-lg font-bold mb-4 text-slate-900">{{ $t('footer.about') }}</h4>
          <ul class="space-y-2 text-slate-600">
            <li><RouterLink to="/" class="hover:text-primary-700 transition-colors">{{ $t('nav.home') }}</RouterLink></li>
            <li><RouterLink to="/scholarships" class="hover:text-primary-700 transition-colors">{{ $t('nav.scholarships') }}</RouterLink></li>
          </ul>
        </div>

        <!-- Legal -->
        <div>
          <h4 class="text-lg font-bold mb-4 text-slate-900">{{ $t('footer.contact') }}</h4>
          <ul class="space-y-2 text-slate-600">
            <li><a href="mailto:info@scholarship.com" class="hover:text-primary-700 transition-colors">info@scholarship.com</a></li>
            <li><a href="tel:+1234567890" class="hover:text-primary-700 transition-colors">+1 (234) 567-890</a></li>
            <li><a href="#" class="hover:text-primary-700 transition-colors">{{ $t('footer.privacy') }}</a></li>
          </ul>
        </div>

        <!-- Social -->
        <div>
          <h4 class="text-lg font-bold mb-4 text-slate-900">{{ $t('footer.terms') }}</h4>
          <ul class="space-y-2 text-slate-600">
            <li><a href="#" class="hover:text-primary-700 transition-colors">Facebook</a></li>
            <li><a href="#" class="hover:text-primary-700 transition-colors">Twitter</a></li>
            <li><a href="#" class="hover:text-primary-700 transition-colors">LinkedIn</a></li>
            <li><a href="#" class="hover:text-primary-700 transition-colors">Instagram</a></li>
          </ul>
        </div>
      </div>

      <!-- Divider -->
      <div class="border-t border-slate-700 pt-8 mt-8">
        <div class="flex flex-col md:flex-row justify-between items-center">
          <p class="text-slate-500 text-sm">
            {{ $t('footer.copyright') }}
          </p>
          <div class="flex space-x-6 mt-4 md:mt-0">
            <a href="#" class="text-slate-500 hover:text-primary-700 transition-colors text-sm">
              {{ $t('footer.privacy') }}
            </a>
            <a href="#" class="text-slate-500 hover:text-primary-700 transition-colors text-sm">
              {{ $t('footer.terms') }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>
