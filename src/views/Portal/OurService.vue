<template>
  <div class="index_service_container">
    <div class="homepage_banner_wrapper">
      <div
        class="banner service"
        :style="{
          backgroundImage: `url(
           ${global.$getImageUrl('/src/assets/images/our_service/Service_Header@2x_00000.jpg')}
          )`,
        }"
      ></div>
      <div class="slogan">
        <div class="content">
          <h1 class="desc1">Our services</h1>
          <p class="desc2">
            You've read that right.<br />
            Our filing service fee is only <b>USD 299</b> for one class and 10 products
          </p>
        </div>
      </div>
    </div>
    <div class="guarantee">
      <h3>Our guarantee</h3>
      <ul>
        <li>
          <span class="icon security"></span>
          <label class="title">Security</label>
          <p>10 years protection. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </li>
        <li class="down">
          <span class="icon priority"></span>
          <label class="title">Priority</label>
          <p>
            First applicant is the winner. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </li>
        <li>
          <span class="icon renewaltime"></span>
          <label class="title">Renewal time</label>
          <p>It takes some time: over 1 year with renewal. Lorem ipsum dolor sit amet.</p>
        </li>
      </ul>
    </div>
    <div class="service_introduction_wrapper background1">
      <div class="common_innercontent_wrapper">
        <div class="article">
          <h2>About Easy Trademark China</h2>
          <p>
            Easy Trademark China started in China in 2015 and quickly became a leading trademark
            registration company there, registering and filing hundred Chinese trademarks, serving
            hundreds of clients each year.
          </p>
          <p>
            The purpose of Easy Trademark China is to grant access to the Chinese trademark market
            for peoples and companies who do not speak and write Chinese.
          </p>
          <p>
            Easy Trade Mark China has been formed to bring the same efficient service to China, in
            cooperation with Coster Associates Law firm.
          </p>
        </div>
        <div class="picture">
          <img src="@/assets/images/our_service/service__banner.jpg" />
        </div>
      </div>
    </div>
    <div class="service_introduction_wrapper">
      <div class="common_innercontent_wrapper">
        <div class="article">
          <h2 class="title">About Coster Associates Law Firm</h2>
          <p>
            Coster Associates is the law firm of Nicolas Coster, specializing in all aspects of
            intellectual property, including trademark filing and registration and defense. Nicolas
            has served as both IP and General Counsel, in-house and out, for corporations and law
            firms, in a career spanning one decade.
          </p>
          <p>
            Over the course of his career, Nicolas has assumed both management and hands-on
            responsibilities for the identification, protection, and enforcement of trademarks.
          </p>
        </div>
        <div class="picture coster">
          <div class="media">
            <img src="@/assets/images/our_service/Coster_logo@2x_00000.jpg" />
          </div>
        </div>
      </div>
    </div>
    <div class="service_introduction_wrapper nopicture bordertop borderbottom">
      <div class="article">
        <h2 class="title">Lorem ipsum</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam non nisl nisi. In ut tortor
          ut nisi vehicula posuere. Nulla ipsum purus, finibus non semper at, fringilla vulputate
          nisi. Ut condimentum urna eget ante porttitor, non ornare diam hendrerit. Aenean et felis
          sapien. Curabitur volutpat felis in tincidunt imperdiet.
        </p>
      </div>
    </div>
    <div class="index_check_wrapper">
      <h2>Check the complete process to obtain your trademark</h2>
      <div class="common_button_item big">
        <a>GO TO PROCESS</a>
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
