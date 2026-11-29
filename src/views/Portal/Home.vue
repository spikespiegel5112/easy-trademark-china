<template>
  <div class="index_homepage_container">
    <div class="homepage_banner_wrapper">
      <div class="banner homepage">
        <div class="media">
          <span
            :style="{
              backgroundImage: `url(${global.$getImageUrl('/src/assets/images/homepage/Homepageeffect@2x_00000.jpg')})`,
            }"
          ></span>
          <img src="@/assets/images/homepage/Homepageeffect@2x_00000.jpg" />
          <span class="alt-title">alt-title</span>
        </div>
      </div>
      <div class="slogan">
        <div class="content">
          <h1 class="desc1">
            <p>File your Chinese Trademark<br />starting from <span>USD 299</span></p>
          </h1>

          <div class="common_button_item big">
            <router-link to="/ChoosePackage">CLICK HERE TO START</router-link>
            <!-- <a href="registration_choosepackage.html"></a> -->
          </div>
          <p class="desc2">
            You've read that right.<br />
            Our filing service fee is only <b>USD 299</b> per class
          </p>
        </div>
      </div>
    </div>
    <div class="search">
      <p>Access to your case</p>
      <div class="main">
        <input type="text" placeholder="Enter a case number..." />
        <a class="iconfont icon-magnifier"></a>
      </div>
    </div>
    <div class="reason">
      <h3 class="question">
        <p>Why register your trademark in China ?</p>
      </h3>
      <ul>
        <li>
          <span class="icon security">
            <div class="media">
              <span>
                <span style="background-image: url(images/homepage/icons8-protect-64.png)"></span>
              </span>
              <img src="@/assets/images/homepage/icons8-protect-64.png" alt="" />
            </div>
          </span>
          <label class="title">Security</label>
          <p>10 years protection. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </li>
        <li class="down">
          <span class="icon priority">
            <div class="media">
              <span>
                <span
                  class="_25"
                  style="background-image: url(images/homepage/icons8-pennant-64.png)"
                ></span>
              </span>
              <img src="@/assets/images/homepage/icons8-pennant-64.png" alt="" />
              <span class="alt-title"></span>
            </div>
          </span>
          <label class="title">Priority</label>
          <p>
            First applicant is the winner. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </li>
        <li>
          <span class="icon renewaltime">
            <div class="media">
              <span>
                <span style="background-image: url(images/homepage/icons8-future-64.png)"></span>
              </span>
              <img src="@/assets/images/homepage/icons8-future-64.png" alt="" />
            </div>
          </span>
          <label class="title">Renewal time</label>
          <p>It takes some time: over 1 year with renewal. Lorem ipsum dolor sit amet.</p>
        </li>
      </ul>
    </div>
    <div class="register">
      <div class="left">
        <div class="common_innercontent_wrapper">
          <div class="content">
            <div class="media">
              <span>
                <span
                  style="background-image: url(images/homepage/mockup1_coster_00000.jpg)"
                ></span>
              </span>
              <img src="@/assets/images/homepage/mockup1_coster_00000.jpg" />
            </div>
          </div>
        </div>
      </div>
      <div class="right">
        <div class="common_innercontent_wrapper">
          <div class="description">
            <h3>Register your trademark easily</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam non nisl nisi. In ut
              tortor ut nisi vehicula posuere. Nulla ipsum purus, finibus non semper at, fringilla
              vulputate nisi. Ut condimentum urna eget ante porttitor, non ornare diam hendrerit.
            </p>
            <div class="operation">
              <div class="common_button_item small">
                <a>Register</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="process">
      <div class="top">
        <div class="media">
          <span>
            <span></span>
          </span>
          <img src="@/assets/images/homepage/mockup2_coster.jpg" />
          <span class="alt-title"></span>
        </div>
      </div>
      <h3>Follow your trademark process</h3>
      <div class="description">
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam non nisl nisi. In ut tortor
          ut nisi vehicula posuere. Nulla ipsum purus, finibus non semper at, fringilla vulputate
          nisi.
        </p>
        <div class="common_button_item little">
          <a>Register</a>
        </div>
      </div>
    </div>
    <div class="clientsay">
      <h3>What our clients say</h3>
      <div class="description">
        <p>
          We helped more than 300<br />
          enterprises to register in China.
        </p>
      </div>
      <div class="maincontent">
        <ul class="detail swiper-wrapper">
          <li class="swiper-slide">
            <div class="profile">
              <span class="avatar">
                <div class="media">
                  <span>
                    <span></span>
                  </span>
                  <img src="@/assets/images/homepage/avatar.jpg" />
                  <span class="alt-title"></span>
                </div>
              </span>
              <label class="name">
                <span
                  >Aaron Morrison, CEO at CompanyAaron Morrison, CEO at CompanyAaron Morrison, CEO
                  at CompanyAaron Morrison, CEO at CompanyAaron Morrison, CEO at CompanyAaron
                  Morrison, CEO at CompanyAaron Morrison, CEO at CompanyAaron Morrison, CEO at
                  CompanyAaron Morrison, CEO at CompanyAaron Morrison, CEO at CompanyAaron Morrison,
                  CEO at CompanyAaron Morrison, CEO at CompanyAaron Morrison, CEO at CompanyAaron
                  Morrison, CEO at CompanyAaron Morrison, CEO at CompanyAaron Morrison, CEO at
                  CompanyAaron Morrison, CEO at CompanyAaron Morrison, CEO at CompanyAaron Morrison,
                  CEO at CompanyAaron Morrison, CEO at CompanyAaron Morrison, CEO at CompanyAaron
                  Morrison, CEO at CompanyAaron Morrison, CEO at CompanyAaron Morrison, CEO at
                  CompanyAaron Morrison, CEO at Company</span
                >
              </label>
            </div>
            <div class="comment">
              <div class="quotation">
                <div>
                  <span class="iconfont icon-quotationleft"></span>
                  <span class="iconfont icon-quotationleft"></span>
                </div>
              </div>
              <p>
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc sed mollis urna.
                Donec egestas a augue sed suscipit. Aenean nec dolor facilisis, auctor mi non,
                tristique ex."
              </p>
            </div>
          </li>
          <li class="swiper-slide">
            <div class="profile">
              <span class="avatar">
                <img src="@/assets/images/homepage/avatar.jpg" />
              </span>
              <label class="name">Aaron Morrison, CEO at Company</label>
            </div>
            <div class="comment">
              <div class="quotation">
                <div>
                  <span class="iconfont icon-quotationleft"></span>
                  <span class="iconfont icon-quotationleft"></span>
                </div>
              </div>
              <p>
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc sed mollis urna.
                Donec egestas a augue sed gestas a augue sed egestas a augue sed egestas a augue sed
                egestas a augue sed egestas a augue sed egestas a augue sed egestas a augue sed
                suscipit. Aenean nec dolor facilisis, auctor mi non, tristique ex."
              </p>
            </div>
          </li>
          <li class="swiper-slide">
            <div class="profile">
              <span class="avatar">
                <img src="@/assets/images/homepage/avatar.jpg" />
              </span>
              <label class="name">Aaron Morrison, CEO at Company</label>
            </div>
            <div class="comment">
              <div class="quotation">
                <div>
                  <span class="iconfont icon-quotationleft"></span>
                  <span class="iconfont icon-quotationleft"></span>
                </div>
              </div>
              <p>
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc sed mollis urna.
                Donec egestas a augue sed suscipit. Aenean nec dolor facilisis, auctor mi non,
                tristique ex."
              </p>
            </div>
          </li>
        </ul>
        <div class="swiper-pagination"></div>
      </div>
    </div>
    <div class="statistic">
      <ul>
        <li>
          <strong>10</strong>
          <span>years</span>
          <p>Average deposit time deposit time deposit time</p>
        </li>
        <li>
          <strong>+300</strong>
          <span>cases</span>
          <p>Average deposit time deposit time deposit time</p>
        </li>
        <li>
          <strong>10</strong>
          <span>countries</span>
          <p>Average deposit time deposit time deposit time</p>
        </li>
      </ul>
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
