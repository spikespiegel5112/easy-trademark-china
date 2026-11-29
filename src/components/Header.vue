<template>
  <div class="common_header_container">
    <div class="common_header_wrapper">
      <div class="left">
        <div class="common_logo_item">
          <a href="index_homepage.html">
            <img src="images/common/logo_black_00000.png" alt="" />
          </a>
        </div>
        <div class="navigation">
          <ul>
            <li class="active"><a href="index_homepage.html">HOME</a></li>
            <li><a href="index_ourservice.html">OUR SERVICES</a></li>
            <li><a href="index_process.html">PROCESS</a></li>
            <li><a href="registration_contactus.html">REGISTRATION</a></li>
          </ul>
        </div>
      </div>

      <div class="right">
        <div class="searchbar">
          <input type="text" placeholder="Enter a case number..." />
          <a class="iconfont icon-magnifier"></a>
        </div>
        <div class="common_dropmenu_wrapper languageswitcher">
          <div
            class="language-switcher-language-url block block-language block-language-blocklanguage-interface"
            id="block-languageswitcher-2"
            role="navigation"
          >
            <ul class="links">
              <li hreflang="en" data-drupal-link-system-path="<front>" class="en is-active">
                <a
                  href="/"
                  class="language-link is-active"
                  hreflang="en"
                  data-drupal-link-system-path="<front>"
                  >English</a
                >
              </li>
              <li hreflang="fr" data-drupal-link-system-path="<front>" class="fr">
                <a
                  href="/fr"
                  class="language-link"
                  hreflang="fr"
                  data-drupal-link-system-path="<front>"
                  >French</a
                >
              </li>
            </ul>
          </div>
          <span class="icon iconfont icon-world"></span>
          <div class="common_select_item">
            <a
              id="dLabel"
              data-toggle="dropdown"
              aria-haspopup="true"
              aria-expanded="false"
              class="title"
            >
              <label for="">English</label>
              <span class="iconfont icon-arrowdown"></span>
            </a>
            <ul class="dropdown-menu" aria-labelledby="dLabel"></ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
