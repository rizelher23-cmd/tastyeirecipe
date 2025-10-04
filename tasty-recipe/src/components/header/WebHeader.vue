<template>
  <header class="shadow-sm container-fluid bg-white py-3 border-bottom fixed-top">
    <div class="container-md d-flex justify-content-between align-items-center">
       <!-- Logo menuju ke halaman home -->
      <router-link to="/">
        <img src="@/assets/images/Logo.png" alt="Logo" />
      </router-link>

      <!-- component navigationbar -->
      <div class="header_navbar row justify-content-between align-items-center">
        <!-- component searchmenu -->
        <div class="col-sm-8 col-4 py-0">
          <div class="d-none d-sm-block">
            <div class="header__searchbar input-group align-items-center border rounded-pill">
              <span class="px-2"><i class="fa-solid fa-magnifying-glass"></i></span>
              <input type="text" class="form-control form-control-sm border-0 rounded-pill" placeholder="Search Recipe" />
            </div>
          </div>
          <div class="d-block d-sm-none border-end text-end px-3">
            <i class="fa-solid fa-magnifying-glass"></i>
          </div>
        </div>

        <!-- Sign Up Button -->
        <router-link to="/signup" class="header__signup col-8 col-sm-4 fw-semibold d-flex justify-content-evenly align-items-center text-decoration-none" style="color: #4c4ddc; text-align: right">
          <i class="fa-solid fa-user"></i>
          <p class="mb-0">Sign Up</p>
        </router-link>
      </div>
    </div>
  </header>
</template>

<script setup>
// Optional
</script>
<style></style>
