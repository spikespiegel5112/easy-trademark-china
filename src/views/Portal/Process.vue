<template>
  <div class="index_process_container">
    <div class="homepage_banner_wrapper">
      <div
        class="banner process"
        :style="{
          backgroundImage: `url(${global.$getImageUrl('/src/assets/images/process/process_banner.jpg')})`,
        }"
      ></div>

      <div class="slogan">
        <div class="content">
          <h1 class="desc1">Trademark process</h1>
          <p class="desc2">
            You've read that right.<br />
            Our filing service fee is only <b>USD 299</b> for one class and 10 products
          </p>
        </div>
      </div>
    </div>

    <div class="introduction">
      <div class="content">
        <div class="article">
          <div class="content">
            <span class="number">1</span>
            <h2 class="title">Register your trademark</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam non nisl nisi. In ut
              tortor ut nisi vehicula posuere. Nulla ipsum purus, finibus non semper at, fringilla
              vulputate nisi. Ut condimentum urna eget ante porttitor, non ornare diam hendrerit.
              Aenean et felis sapien.
            </p>
          </div>
        </div>
        <div class="picture">
          <div class="media">
            <span>
              <span
                :style="{
                  backgroundImage: `url(${global.$getImageUrl('/src/assets/images/process/step_1_00000.png')})`,
                }"
              ></span>
            </span>
            <img src="@/assets/images/process/step_1_00000.png" />
          </div>
        </div>
      </div>
    </div>
    <div class="introduction background1">
      <div class="content">
        <div class="article">
          <div class="content">
            <span class="number">2</span>
            <h2 class="title">Trademark validation</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam non nisl nisi. In ut
              tortor ut nisi vehicula posuere. Nulla ipsum purus, finibus non semper at, fringilla
              vulputate nisi. Ut condimentum urna eget ante porttitor, non ornare diam hendrerit.
              Aenean et felis sapien.
            </p>
          </div>
        </div>
        <div class="picture">
          <div class="media">
            <span>
              <span
                :style="{
                  backgroundImage: `url(${global.$getImageUrl('/src/assets/images/process/step_2_00000.png')})`,
                }"
              ></span>
            </span>
            <img src="@/assets/images/process/step_2_00000.png" />
          </div>
        </div>
      </div>
    </div>
    <div class="introduction">
      <div class="content">
        <div class="article">
          <div class="content">
            <span class="number">3</span>
            <h2 class="title">Journal publication</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam non nisl nisi. In ut
              tortor ut nisi vehicula posuere. Nulla ipsum purus, finibus non semper at, fringilla
              vulputate nisi. Ut condimentum urna eget ante porttitor, non ornare diam hendrerit.
              Aenean et felis sapien.
            </p>
          </div>
        </div>
        <div class="picture">
          <div class="media">
            <span>
              <span
                :style="{
                  backgroundImage: `url(${global.$getImageUrl('/src/assets/images/process/step_3_00000.png')})`,
                }"
              ></span>
            </span>
            <img src="@/assets/images/process/step_3_00000.png" />
          </div>
        </div>
      </div>
    </div>
    <div class="introduction background1">
      <div class="content">
        <div class="article">
          <div class="content">
            <span class="number">4</span>
            <h2 class="title">Ready to use</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam non nisl nisi. In ut
              tortor ut nisi vehicula posuere. Nulla ipsum purus, finibus non semper at, fringilla
              vulputate nisi. Ut condimentum urna eget ante porttitor, non ornare diam hendrerit.
              Aenean et felis sapien.
            </p>
          </div>
        </div>
        <div class="picture">
          <div class="media">
            <span>
              <span
                :style="{
                  backgroundImage: `url(${global.$getImageUrl('/src/assets/images/process/step_4_00000.png')})`,
                }"
              ></span>
            </span>
            <img src="@/assets/images/process/step_4_00000.png" />
          </div>
        </div>
      </div>
    </div>
    <div class="index_check_wrapper">
      <h2>Deposit your trademark in China now</h2>
      <div class="common_button_item big">
        <a>CLICK HERE TO START</a>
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
import type { Rule } from 'ant-design-vue/es/form'
import utils from '@/utils/utils'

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

const init = async () => {
  setTimeout(() => {
    // 火狐需要等待一会儿才能获取dom
  }, 100)
}

onMounted(async () => {
  init()
})

onBeforeUnmount(() => {})
</script>

<style scoped lang="scss">
.login_container {
  width: 100%;
  height: 100vh;
  min-height: 100vh;
  background-color: #05061c;
  background-image: url('@/assets/login_bg.png');
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  overflow: hidden;
  position: absolute;
  top: 0;
  .title {
    margin: 1rem 0 0 0;
    padding: 0 0 0 1rem;
    font-family: ALiHanYiZhiNengHeiTi-2;
    font-size: 0.75rem;
    color: #fff;
    text-shadow: 0.01rem 0.01rem 0.5rem #5585f4;
  }
  .main {
    width: 100%;
    text-align: right;
    .content {
      display: inline-block;
      margin: 1rem 2rem 0 0;
      padding: 0.2rem;
      width: 8rem;
      height: 8rem;
      border: 1px solid #999;
      border-radius: 0.2rem;
      background-color: rgba(2, 13, 38, 0.7);
      > label {
        display: block;
        margin: 0.5rem 0 0.8rem 0;
        text-align: center;
        font-size: 0.5rem;
        color: #fff;
        font-weight: bold;
      }
      :deep(.ant-form) {
        margin: 0 auto;
        width: 4rem;
        .ant-form-item {
          .ant-form-item-control-input {
            background-color: transparent;

            .ant-form-item-control-input-content {
              background-color: transparent;

              .ant-input-affix-wrapper {
                border: 1px solid #aaa;
                background-color: transparent;
                .ant-input-suffix {
                  display: flex;
                  width: 1rem;
                  height: 0.5rem;
                  align-items: center;
                  .verifycode {
                    display: inline-block;
                    width: 100%;
                    height: 100%;
                    background-color: black;
                  }
                }
                .ant-input-prefix {
                  display: flex;
                  height: 0.5rem;
                  align-items: center;
                  span {
                    display: inline-block;
                    margin: 0 0.1rem;
                    padding: 0 0.1rem 0 0;
                    width: 0.35rem;
                    height: 0.2rem;
                    background-repeat: no-repeat;
                    background-size: contain;
                    border-right: 1px solid #ccc;
                  }
                  .username {
                    background-image: url('@/assets/login_username.png');
                  }
                  .password {
                    background-image: url('@/assets/login_password.png');
                  }
                }
                .ant-input {
                  background-color: transparent;

                  &::placeholder {
                    color: #ccc;
                  }
                }
              }
            }
          }
        }
      }
      .submitbutton {
        margin: 0.2rem 0 0 0;
        width: 100%;
      }
      .forgetpassword {
        margin: 0.5rem auto 0;
        width: 4rem;
        color: #ccc;
        text-align: center;
        font-size: 0.2rem;
        .a-button {
        }
      }
    }
  }
  .footer {
    margin: 0 0 0.2rem 0;
    width: 100%;
    height: 0.3rem;
    font-size: 0.25rem;
    color: #fff;
    position: absolute;
    bottom: 0;
    text-align: center;
  }
}
</style>
