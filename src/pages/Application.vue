<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
    <div class="container mx-auto max-w-4xl">
      <!-- Progress Bar -->
      <div class="mb-8">
        <div class="flex justify-between mb-4">
          <span v-for="step in 3" :key="step" class="text-sm font-semibold" :class="[
            step <= currentStep ? 'text-primary-600' : 'text-gray-400'
          ]">
            Step {{ step }}
          </span>
        </div>
        <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div class="bg-gradient-to-r from-primary-600 to-primary-700 h-2 rounded-full transition-all duration-500" :style="{ width: (currentStep / 3 * 100) + '%' }"></div>
        </div>
      </div>

      <!-- Form -->
      <form @submit.prevent="submitApplication" class="space-y-8">
        <!-- Step 1: Personal Information -->
        <div v-if="currentStep === 1" class="card p-8 animate-fadeIn">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            {{ $t('application.personalInfo') }}
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {{ $t('application.firstName') }} *
              </label>
              <input
                v-model="form.firstName"
                type="text"
                class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
              <span v-if="errors.firstName" class="text-red-500 text-sm mt-1">{{ errors.firstName }}</span>
            </div>

            <div>
              <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {{ $t('application.lastName') }} *
              </label>
              <input
                v-model="form.lastName"
                type="text"
                class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
              <span v-if="errors.lastName" class="text-red-500 text-sm mt-1">{{ errors.lastName }}</span>
            </div>

            <div>
              <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {{ $t('application.email') }} *
              </label>
              <input
                v-model="form.email"
                type="email"
                class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
              <span v-if="errors.email" class="text-red-500 text-sm mt-1">{{ errors.email }}</span>
            </div>

            <div>
              <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {{ $t('application.phone') }} *
              </label>
              <input
                v-model="form.phone"
                type="tel"
                class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
              <span v-if="errors.phone" class="text-red-500 text-sm mt-1">{{ errors.phone }}</span>
            </div>

            <div>
              <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {{ $t('application.dateOfBirth') }} *
              </label>
              <input
                v-model="form.dateOfBirth"
                type="date"
                class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
              <span v-if="errors.dateOfBirth" class="text-red-500 text-sm mt-1">{{ errors.dateOfBirth }}</span>
            </div>

            <div>
              <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {{ $t('application.country') }} *
              </label>
              <input
                v-model="form.country"
                type="text"
                class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
              <span v-if="errors.country" class="text-red-500 text-sm mt-1">{{ errors.country }}</span>
            </div>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              {{ $t('application.address') }} *
            </label>
            <textarea
              v-model="form.address"
              rows="2"
              class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            ></textarea>
            <span v-if="errors.address" class="text-red-500 text-sm mt-1">{{ errors.address }}</span>
          </div>
        </div>

        <!-- Step 2: Education Information -->
        <div v-if="currentStep === 2" class="card p-8 animate-fadeIn">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            {{ $t('application.educationInfo') }}
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {{ $t('application.university') }} *
              </label>
              <input
                v-model="form.university"
                type="text"
                class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {{ $t('application.field') }} *
              </label>
              <input
                v-model="form.field"
                type="text"
                class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {{ $t('application.gpa') }} *
              </label>
              <input
                v-model.number="form.gpa"
                type="number"
                step="0.01"
                min="0"
                max="4"
                class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {{ $t('application.academicYear') }} *
              </label>
              <select
                v-model="form.academicYear"
                class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              >
                <option value="">Select Year</option>
                <option value="freshman">Freshman</option>
                <option value="sophomore">Sophomore</option>
                <option value="junior">Junior</option>
                <option value="senior">Senior</option>
                <option value="graduate">Graduate</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              {{ $t('application.essay') }} *
            </label>
            <textarea
              v-model="form.essay"
              rows="6"
              placeholder="Write your personal statement or essay (500-1000 words recommended)"
              class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            ></textarea>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">{{ form.essay.length }} characters</p>
          </div>
        </div>

        <!-- Step 3: Documents & Review -->
        <div v-if="currentStep === 3" class="card p-8 animate-fadeIn">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            {{ $t('application.documents') }}
          </h2>

          <div class="space-y-6 mb-8">
            <div v-for="doc in ['transcript', 'coverLetter', 'reference1']" :key="doc">
              <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {{ $t(`application.${doc}`) }} *
              </label>
              <div class="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-6 text-center hover:border-primary-500 transition-colors cursor-pointer">
                <input
                  type="file"
                  class="hidden"
                  @change="handleFileUpload"
                  accept=".pdf,.doc,.docx"
                />
                <div class="text-4xl mb-2">📄</div>
                <p class="text-gray-600 dark:text-gray-400">
                  Drag and drop or click to upload
                </p>
                <p class="text-sm text-gray-500 dark:text-gray-500 mt-1">
                  PDF, DOC, or DOCX (Max 5MB)
                </p>
              </div>
            </div>
          </div>

          <!-- Review Summary -->
          <div class="bg-primary-50 dark:bg-primary-900/20 rounded-lg p-6 mb-8 border border-primary-200 dark:border-primary-800">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Application Summary</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p class="text-sm text-gray-600 dark:text-gray-400">Name</p>
                <p class="font-semibold text-gray-900 dark:text-white">{{ form.firstName }} {{ form.lastName }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-600 dark:text-gray-400">Email</p>
                <p class="font-semibold text-gray-900 dark:text-white">{{ form.email }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-600 dark:text-gray-400">University</p>
                <p class="font-semibold text-gray-900 dark:text-white">{{ form.university }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-600 dark:text-gray-400">GPA</p>
                <p class="font-semibold text-gray-900 dark:text-white">{{ form.gpa }}</p>
              </div>
            </div>
          </div>

          <!-- Terms -->
          <div class="flex items-start space-x-3 mb-8">
            <input
              v-model="form.agreedToTerms"
              type="checkbox"
              class="mt-1 w-4 h-4 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
              required
            />
            <label class="text-gray-700 dark:text-gray-300">
              I certify that all information provided in this application is true and accurate. I understand that providing false information may result in disqualification.
            </label>
          </div>
        </div>

        <!-- Navigation Buttons -->
        <div class="flex justify-between gap-4">
          <button
            v-if="currentStep > 1"
            type="button"
            @click="currentStep--"
            class="btn-secondary py-3 px-8 font-semibold"
          >
            {{ $t('common.back') }}
          </button>

          <div v-if="currentStep < 3" class="flex-1"></div>

          <button
            v-if="currentStep < 3"
            type="button"
            @click="nextStep"
            class="btn-primary py-3 px-8 font-semibold"
          >
            Next Step
          </button>

          <button
            v-else
            type="submit"
            class="btn-primary py-3 px-8 font-semibold min-w-48"
          >
            {{ $t('application.submit') }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const router = useRouter()

const currentStep = ref(1)
const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  dateOfBirth: '',
  country: '',
  address: '',
  university: '',
  field: '',
  gpa: 0,
  academicYear: '',
  essay: '',
  agreedToTerms: false
})

const errors = ref({})

const validateStep1 = () => {
  errors.value = {}
  if (!form.value.firstName) errors.value.firstName = t('application.required')
  if (!form.value.lastName) errors.value.lastName = t('application.required')
  if (!form.value.email) errors.value.email = t('application.required')
  if (!form.value.email.includes('@')) errors.value.email = t('application.invalidEmail')
  if (!form.value.phone) errors.value.phone = t('application.required')
  if (!form.value.dateOfBirth) errors.value.dateOfBirth = t('application.required')
  if (!form.value.country) errors.value.country = t('application.required')
  if (!form.value.address) errors.value.address = t('application.required')
  
  return Object.keys(errors.value).length === 0
}

const nextStep = () => {
  if (currentStep.value === 1 && !validateStep1()) return
  currentStep.value++
}

const submitApplication = () => {
  if (!form.value.agreedToTerms) {
    alert('Please agree to the terms and conditions')
    return
  }

  // Save application to localStorage
  const applications = JSON.parse(localStorage.getItem('applications') || '[]')
  applications.push({
    id: Date.now(),
    ...form.value,
    submittedAt: new Date().toISOString(),
    status: 'pending'
  })
  localStorage.setItem('applications', JSON.stringify(applications))

  alert('Application submitted successfully!')
  router.push('/dashboard')
}

const handleFileUpload = () => {
  // Handle file upload logic
}
</script>

<style scoped>
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.3s ease-in-out;
}
</style>
