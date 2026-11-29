<template>
  <div class="registration_choosepackage_container">
    <div class="common_main_wrapper">
      <div class="common_step_wrapper">
        <label class="title">CHOOSE YOUR PACKAGE</label>
        <div class="main">
          <ul>
            <li class="active">
              <div class="content">
                <div class="number">
                  <span>1</span>
                </div>
                <label>PACKAGE</label>
              </div>
            </li>
            <li>
              <div class="content">
                <div class="number">
                  <span>2</span>
                </div>
                <label>INFORMATION</label>
              </div>
            </li>
            <li>
              <div class="content">
                <div class="number">
                  <span>3</span>
                </div>
                <label>VALIDATION</label>
              </div>
            </li>
            <li>
              <div class="content">
                <div class="number">
                  <span>4</span>
                </div>
                <label>PAYMENT</label>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div class="maincontent">
        <h2 class="title">
          Choose your package
          <div class="switcher">
            <div class="common_button_item little text">
              <a>EUR</a>
            </div>
            <div class="common_button_item little text active">
              <a>USD</a>
            </div>
          </div>
        </h2>

        <div class="selection swiper-container">
          <ul class="swiper-wrapper">
            <li class="swiper-slide">
              <img src="@/assets/images/choose_package/icons8-search-64.png" />
              <label class="title">Trademark research</label>
              <div class="price">
                <span>from</span>
                <label>150$</label>
              </div>
              <div class="description">Lorem ipsum dolor sit amet</div>
              <ul class="specification">
                <li>
                  <span class="iconfont icon-ok"></span>
                  <label>Lorem ipsum dolor sit amet</label>
                </li>
                <li>
                  <span class="iconfont icon-ok"></span>
                  <label>Lorem ipsum dolor sit amet</label>
                </li>
                <li>
                  <span class="iconfont icon-ok"></span>
                  <label>Lorem ipsum dolor sit amet</label>
                </li>
                <li>
                  <span class="iconfont icon-ok"></span>
                  <label>Lorem ipsum dolor sit amet</label>
                </li>
                <li>
                  <span class="iconfont icon-ok"></span>
                  <label>Lorem ipsum dolor sit amet</label>
                </li>
              </ul>
              <div class="common_button_item empty">
                <a href="registration_information_vue.html">Get started</a>
              </div>
            </li>
            <li class="swiper-slide highlight">
              <img src="@/assets/images/choose_package/icons8-sign-document-64.png" />
              <label class="title">Trademark purchase</label>
              <div class="price">
                <span>from</span>
                <label>290$</label>
              </div>
              <div class="description">Lorem ipsum dolor sit amet</div>
              <ul class="specification">
                <li>
                  <span class="iconfont icon-ok"></span>
                  <label>Lorem ipsum dolor sit amet</label>
                </li>
                <li>
                  <span class="iconfont icon-ok"></span>
                  <label>Lorem ipsum dolor sit amet</label>
                </li>
                <li>
                  <span class="iconfont icon-ok"></span>
                  <label>Lorem ipsum dolor sit amet</label>
                </li>
                <li>
                  <span class="iconfont icon-ok"></span>
                  <label>Lorem ipsum dolor sit amet</label>
                </li>
                <li>
                  <span class="iconfont icon-ok"></span>
                  <label>Lorem ipsum dolor sit amet</label>
                </li>
              </ul>
              <div class="common_button_item empty">
                <a href="registration_information_vue.html">Get started</a>
              </div>
            </li>
            <li class="swiper-slide">
              <img src="@/assets/images/choose_package/icons8-delivered-mail-64.png" />
              <label class="title">10 years brand renewal</label>
              <div class="price">
                <span>Contact us for pricing</span>
              </div>
              <div class="description">Lorem ipsum dolor sit amet</div>
              <ul class="specification">
                <li>
                  <span class="iconfont icon-ok"></span>
                  <label>Lorem ipsum dolor sit amet</label>
                </li>
                <li>
                  <span class="iconfont icon-ok"></span>
                  <label>Lorem ipsum dolor sit amet</label>
                </li>
                <li>
                  <span class="iconfont icon-ok"></span>
                  <label>Lorem ipsum dolor sit amet</label>
                </li>
                <li>
                  <span class="iconfont icon-ok"></span>
                  <label>Lorem ipsum dolor sit amet</label>
                </li>
                <li>
                  <span class="iconfont icon-ok"></span>
                  <label>Lorem ipsum dolor sit amet</label>
                </li>
              </ul>
              <div class="common_button_item empty">
                <a href="registration_information_vue.html">Get started</a>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="tsx" setup>
import {
  reactive,
  watch,
  computed,
  onMounted,
  onBeforeUnmount,
  getCurrentInstance,
  ComponentInternalInstance,
  ref,
  nextTick,
} from 'vue'
import Swiper from 'swiper'

import type { Rule } from 'ant-design-vue/es/form'

import { authLoginRequest, sysSysUserResetPasswordRequest } from '@/api/auth'
import getUserInfoPromise from '@/utils/permission'

const currentInstance = getCurrentInstance() as ComponentInternalInstance
const global = currentInstance.appContext.config.globalProperties

const formDataRef = ref()

const state = reactive({
  visible: false,
  loading: false,
  formData: {
    password: 'string',
    seconds: 30,
    username: 'user4',
  },
})

const rules: Record<string, Rule[]> = {
  username: [
    {
      required: true,
      message: '请输入用户名',
      trigger: 'change',
    },
  ],
  password: [
    {
      required: true,
      message: '请输入密码',
      trigger: 'change',
    },
  ],
  seconds: [
    {
      required: true,
      message: '请输入验证码',
      trigger: 'change',
    },
  ],
}

const handleCancelResetPassword = () => {}

const handleLogin = (event: any) => {
  event.preventDefault()
  formDataRef.value
    .validate()
    .then((response: any) => {
      submitLogin()
    })
    .catch((error: any) => {
      console.log(error)
    })
}

const submitLogin = () => {
  state.loading = true
  authLoginRequest(state.formData)
    .then(async (response: any) => {
      localStorage.setItem('token', response.data)
      global.$store.commit('app/clearUserInfo')
      await getUserInfoPromise()
      global.$message.success('登录成功')
      setTimeout(() => {
        global.$router.push({
          path: '/Dashboard',
        })
      }, 500)
      setTimeout(() => {
        state.loading = false
      }, 2000)
    })
    .catch((error: any) => {
      global.$message.error(error.message)
      console.log(error)
      state.loading = false
    })
}

const init = () => {
  const element = document.querySelector('.registration_choosepackage_container .swiper-container')

  if (!element) {
    console.error('Swiper 容器未找到')
    debugger
    return
  }

  const swiper = new Swiper('.registration_choosepackage_container .swiper-container', {
    slidesPerView: 'auto',
    breakpoints: {
      768: {
        centeredSlides: true,
      },
    },
  })
  console.log('Swiper initialized:', swiper)
}

onMounted(async () => {
  setTimeout(() => {
    init()
  }, 500)
})

onBeforeUnmount(() => {})
</script>

<style scoped lang="scss">
@use '@/assets/sass/settings.scss' as *;
@use 'swiper/css' as *;

.registration_choosepackage_container {
  .maincontent {
    width: 100%;
    // height: 810px;
    background-color: $background1;

    > .title {
      margin: 0 auto;
      padding: 55px 0 0 0;
      width: 1440px;
      text-align: center;
      position: relative;

      .switcher {
        width: 300px;
        position: absolute;
        right: 0;
        bottom: 0;
        font-size: 0;

        .common_button_item {
          a {
            padding: 4px;
            opacity: 0.6;
            color: $primary_black;
          }

          &.active {
            a {
              opacity: 1;
            }
          }
        }
      }
    }
    overflow: hidden;

    .selection {
      padding: 40px 0 80px 0;
      // height: 680px;
      > ul {
        margin: 0 auto;
        padding: 0;
        // width: 930px;
        // width: 300px;
        text-align: center;

        & > li {
          display: inline-block;
          margin: 0 20px;
          padding: 20px 30px;
          width: 270px;
          // height: 550px;
          vertical-align: middle;
          background-color: #fff;
          position: relative;
          border-radius: 5px;
          box-shadow: 0 0 20px rgba(0, 0, 0, 0.15);

          &.highlight {
            top: 20px;
            box-shadow: 0 0 25px rgba(0, 0, 0, 0.2);
          }

          img {
            display: block;
            margin: 40px auto;
            width: 64px;
            height: 64px;
          }

          .title {
            font-size: 16px;
          }

          .price {
            height: 60px;
            margin: 50px 0 0 0;

            span {
              font-size: 14px;
              color: #8c96a5;
            }

            label {
              font-size: 35px;
              color: $grey_blue;
              font-weight: bold;
            }
          }

          .description {
            display: block;
            margin: 25px 0;
            color: $primary_black;
            opacity: 0.6;
          }

          .specification {
            padding: 0 0 80px 0;

            li {
              height: 25px;
              font-size: 12px;
              color: $primary_black;
              opacity: 0.6;
              position: relative;

              span {
                font-size: 12px;
                color: $grey_blue;
                position: absolute;
                left: 0;
                top: 2px;
              }
            }
          }

          .common_button_item {
            width: 210px;
            position: absolute;
            bottom: 20px;
            left: 30px;
          }
        }
      }
    }
  }
}

@media screen and (max-width: 768px) {
  .registration_choosepackage_container {
    .maincontent {
      > .title {
        width: 100%;
        position: relative;

        .switcher {
          padding: 0 5%;
          width: 100%;
          position: absolute;
          right: 0;
          bottom: 30px;
          text-align: right;
        }
      }

      .selection {
        width: 100%;
        > ul {
          > li {
            &.highlight {
              top: 0;
            }
          }
        }
      }
    }
  }
}
</style>
