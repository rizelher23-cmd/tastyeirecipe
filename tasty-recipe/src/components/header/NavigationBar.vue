<template>
  <div class="header_navbar row justify-content-between align-items-center" style="width: 450px">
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
    <!-- component signup -->
    <div class="header__signup col-7 col-sm-3 fw-semibold d-flex justify-content-evenly align-items-center text-decoration-none" style="color: #4c4ddc; text-align: right">
      <i class="fa-solid fa-user"></i>
      <p class="mb-0">Sign Up</p>
    </div>
  </div>
</template>
