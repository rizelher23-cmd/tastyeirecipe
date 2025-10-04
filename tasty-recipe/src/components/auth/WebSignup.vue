<template>
  <div class="container-fluid py-5" style="background-color: #f5f5f5">
    <div style="background-color: #ffffff" class="p-5 m-auto signup-form">
      <div class="text-center">
        <img src="@/assets/images/logo.png" alt="Logo" />
        <h2 class="mt-4">Create your account</h2>
        <p>Enter your details to use all the app features.</p>
      </div>

      <form class="mt-3">
        <div class="row">
          <div class="col-md-6">
            <!-- Firstname -->
            <base-input type="text" identity="firstname" placeholder="Ex: Jack" label="Firstname"></base-input>
          </div>
          <div class="col-md-6">
            <!-- Lastname -->
            <base-input type="text" identity="lastname" placeholder="Ex: Daniel" label="Lastname"></base-input>
          </div>
        </div>
        <div class="my-4">
          <!-- Username -->
          <base-input type="text" identity="username" placeholder="Your username" label="Username"></base-input>
        </div>
        <div class="my-4">
          <!-- Email -->
          <base-input type="email" identity="email" placeholder="Your email" label="Email"></base-input>
        </div>
        <div class="my-4">
          <!-- Password -->
          <base-input type="password" identity="password" placeholder="Your password" label="Password"></base-input>
        </div>
        <div class="my-4">
          <!-- Confirm Password -->
          <base-input type="password" indentity="confirmationPassword" placeholder="Same with password" label="Confirmation Password"></base-input>
        </div>
      </form>
      <div class="my-4">
        <div>
    <label for="image-upload" class="cursor-pointer d-block text-center">
      <div class="border p-1 mt-2 rounded-circle d-inline-block position-relative">
        <img
          :src="imageUrl || defaultImage"
          class="rounded-circle"
          width="140"
          height="150"
          style="object-fit: cover"
        />
        <!-- Icon Kamera -->
        <div class="position-absolute bottom-0 start-50 translate-middle-x">
          <i class="fa-solid fa-camera fs-5 p-2 rounded-circle bg-white"></i>
        </div>
      </div>
    </label>

    <!-- Hidden file input -->
    <input
      id="image-upload"
      type="file"
      accept="image/*"
      @change="handleImageUpload"
      class="d-none"
    />
  </div>
      </div>

      <div class="text-center mt-4">
        <p class="fw-semibold">
          Already have an account?
          <router-link to="/login" class="text-decoration-none" style="color: #4c4ddc">Login</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
// Optional: add logic here
import BaseInput from "../ui/BaseInput.vue";
import { ref } from 'vue'

const defaultImage = 'https://tse4.mm.bing.net/th/id/OIP.hYqug5fy4GPNJ-M8Igaa_QHaHa?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3'
const imageUrl = ref(null)

function handleImageUpload(event) {
  const file = event.target.files[0]
  if (file && file.type.startsWith('image/')) {
    imageUrl.value = URL.createObjectURL(file)
  }
}
</script>
