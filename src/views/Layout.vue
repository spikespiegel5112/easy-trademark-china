<template>
  <div class="common_main_container">
    <div class="common_header_container">
      <div class="common_header_wrapper">
        <div class="left">
          <div class="common_logo_item">
            <router-link to="/">
              <img src="@/assets/images/common/logo_black_00000.png" alt="" />
            </router-link>
          </div>
          <div class="navigation">
            <ul>
              <li
                v-for="item in menuDictionary.filter((item) => item.header)"
                :class="{ active: state.currentActiveButton === item.name }"
              >
                <a @click="handleNavigate(item.name)">{{ item.title }}</a>
              </li>
            </ul>
          </div>
        </div>

        <div class="right">
          <div class="searchbar">
            <input type="text" placeholder="Enter a case number..." />
            <a class="iconfont icon-magnifier" @click="handleSearch()"></a>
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
    <div class="common_mobileheader_container">
      <div class="main row">
        <div class="col_18">
          <div class="common_logo_item">
            <a href="index_homepage.html">
              <img src="@/assets/images/common/logo_black_00000.png" alt="" />
            </a>
          </div>
        </div>
        <div class="col_6 alignright">
          <a class="search iconfont icon-magnifier" @click="handleToggleSearchbar()"> </a>
          <a class="menu iconfont icon-menu" @click="handleToggleMenu()"> </a>
        </div>
      </div>
      <div class="searchbar">
        <div class="row">
          <div class="col_19">
            <div class="main row">
              <span class="iconfont icon-magnifier"></span>
              <input type="text" placeholder="Registration number" />
            </div>
          </div>
          <div class="col_5 center">
            <a class="common_button_item text cancel" @click="handleToggleSearchbar()">Cancel</a>
          </div>
        </div>
      </div>
      <nav class="common_menu_wrapper menu-wrap">
        <div class="main">
          <div class="header">
            <div class="common_logo_item">
              <a href="index_homepage.html">
                <img src="@/assets/images/common/logo_black_00000.png" alt="" />
              </a>
            </div>
            <a class="iconfont icon-cross close" @click="handleToggleMenu()"></a>
          </div>
          <ul>
            <li class="active"><a href="index_homepage.html">HOME</a></li>
            <li><a href="index_ourservice.html">OUR SERVICES</a></li>
            <li><a href="index_process.html">PROCESS</a></li>
            <li><a href="registration_contactus.html">REGISTERATION</a></li>
          </ul>
          <div class="footer">
            <div class="common_dropmenu_wrapper languageswitcher">
              <span class="icon iconfont icon-world"></span>
              <div class="common_select_item dropup">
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
                <ul class="dropdown-menu" aria-labelledby="dLabel">
                  <!-- <li data-lang="en">
                                        <a>English</a>
                                    </li>
                                    <li data-lang="fr">
                                        <a>France</a>
                                    </li> -->
                </ul>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>

    <div class="common_main_wrapper">
      <router-view></router-view>
    </div>
    <div class="common_footer_container">
      <div class="common_footer_wrapper">
        <div class="main">
          <div class="logo">
            <span></span>
            <p>File, renew or protect your trademark with EASYTRADEMARKCHINA.com</p>
          </div>
          <nav>
            <ul>
              <li
                v-for="item in menuDictionary"
                :class="{ active: state.currentActiveButton === item.name }"
              >
                <a @click="handleNavigate(item.name)">{{ item.title }}</a>
              </li>
            </ul>
          </nav>
        </div>
        <div class="copyright">
          <p>© Copyright 2019 EASYCHINATRADEMARK / All rights reserved</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="tsx" setup>
import { getCurrentInstance, ComponentInternalInstance } from 'vue'
import { RouteRecordNameGeneric } from 'vue-router'
const currentInstance = getCurrentInstance() as ComponentInternalInstance
const global = currentInstance.appContext.config.globalProperties

const menuDictionary = [
  {
    title: 'Home',
    name: 'Home',
    header: true,
  },
  {
    title: 'Our Service',
    name: 'OurService',
    header: true,
  },
  {
    title: 'Process',
    name: 'Process',
    header: true,
  },
  {
    title: 'Registration',
    name: 'Registration',
    header: true,
  },
  {
    title: 'Contact',
    name: 'Contact',
  },
  {
    title: 'Terms and conditions',
    name: 'Terms and conditions',
  },
]

const state = reactive({
  currentActiveButton: 'Home' as RouteRecordNameGeneric | string | undefined,
})

watch(
  () => global.$route,
  (value: string) => {
    initRoute()
  },
)

const initRoute = () => {
  global.$route.matched.forEach((item) => {
    if (menuDictionary.some((item2) => item2.name === item.name)) {
      state.currentActiveButton = item.name
    }
  })
}

const handleNavigate = (routeName: string) => {
  global.$router.push({
    name: routeName,
  })
  state.currentActiveButton = routeName
}

const init = () => {
  state.currentActiveButton = global.$route.name
  initRoute()
}

const handleToggleSearchbar = () => {
  document.getElementsByClassName('searchbar')[1].classList.toggle('active')
}

const handleSearch = () => {}
const handleToggleMenu = () => {
  document.body.classList.toggle('show-menu')
}

onMounted(() => {
  init()
})
</script>
