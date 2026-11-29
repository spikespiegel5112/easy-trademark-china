<template>
  <div class="registration_form_container">
    <div class="homepage_banner_wrapper">
      <div class="banner register">
        <div class="media">
          <span>
            <span
              :style="{
                backgroundImage: `url(${global.$getImageUrl('/src/assets/images/registration/Contact_header@2x_00000.jpg')})`,
              }"
            ></span>
          </span>
          <img src="@/assets/images/registration/Contact_header@2x_00000.jpg" alt="" />
        </div>
      </div>
      <!-- <img src="@/assets/images/registration/Contact_header@2x_00000.jpg" /> -->
      <div class="slogan">
        <div class="content">
          <h1 class="desc1">Contact us</h1>

          <p class="desc2">
            You've read that right.<br />
            Our filing service fee is only <b>USD 299</b> for one class and 10 products
          </p>
        </div>
      </div>
    </div>

    <div class="form_wrapper common_form_wrapper">
      <h2 class="center">Leave us a message</h2>
      <div class="common_form_item row">
        <label class="title">Name</label>
        <input type="text" />
      </div>
      <div class="common_form_item row">
        <label class="title">E-mail address</label>
        <input type="text" />
      </div>
      <div class="common_form_item row">
        <label class="title">Phone number</label>
        <input type="text" />
      </div>
      <div class="common_form_item row">
        <label class="title">Easytrademark Registration Number if you are a client</label>
        <input type="text" />
      </div>
      <div class="common_form_item row">
        <label class="title">Your message</label>
        <textarea></textarea>
      </div>
      <div class="submit">
        <button class="common_button_item long primary btn">SEND</button>
        <!-- <div class="common_button_item long">
                        <a href="registration_choosepackage.html"> SEND</a>
                    </div> -->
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
.registration_form_container > h2 {
  margin: 50px 0 0 0;
}

.registration_form_container .form_wrapper {
  margin: 0 auto;
  width: 540px;
}
.registration_form_container .form_wrapper h2 {
  margin: 40px 0;
}
.registration_form_container .form_wrapper .common_form_item {
  margin: 0 0 20px 0;
}

.registration_form_container .submit,
.registration_form_container #edit-actions {
  padding: 20px 0 80px 0;
}

.registration_choosepackage_container .maincontent {
  width: 100%;
  background-color: #f6f6f9;
}
.registration_choosepackage_container .maincontent > .title {
  margin: 0 auto;
  padding: 55px 0 0 0;
  width: 1440px;
  text-align: center;
  position: relative;
}
.registration_choosepackage_container .maincontent > .title .switcher {
  width: 300px;
  position: absolute;
  right: 0;
  bottom: 0;
  font-size: 0;
}
.registration_choosepackage_container .maincontent > .title .switcher .common_button_item a {
  padding: 4px;
  opacity: 0.6;
  color: #211e17;
}
.registration_choosepackage_container .maincontent > .title .switcher .common_button_item.active a {
  opacity: 1;
}
.registration_choosepackage_container .maincontent .selection {
  padding: 40px 0 80px 0;
}
.registration_choosepackage_container .maincontent .selection > ul {
  margin: 0 auto;
  padding: 0;
  width: 920px;
  text-align: center;
}
.registration_choosepackage_container .maincontent .selection > ul > li {
  display: inline-block;
  margin: 0 20px;
  padding: 20px 30px;
  width: 270px;
  vertical-align: middle;
  background-color: #fff;
  position: relative;
  border-radius: 5px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.15);
}
.registration_choosepackage_container .maincontent .selection > ul > li.highlight {
  top: 20px;
  box-shadow: 0 0 25px rgba(0, 0, 0, 0.2);
}
.registration_choosepackage_container .maincontent .selection > ul > li img {
  display: block;
  margin: 40px auto;
  width: 64px;
  height: 64px;
}
.registration_choosepackage_container .maincontent .selection > ul > li .title {
  font-size: 16px;
}
.registration_choosepackage_container .maincontent .selection > ul > li .price {
  height: 60px;
  margin: 50px 0 0 0;
}
.registration_choosepackage_container .maincontent .selection > ul > li .price span {
  font-size: 14px;
  color: #8c96a5;
}
.registration_choosepackage_container .maincontent .selection > ul > li .price label {
  font-size: 35px;
  color: #192e4b;
  font-weight: bold;
}
.registration_choosepackage_container .maincontent .selection > ul > li .description {
  display: block;
  margin: 25px 0;
  color: #211e17;
  opacity: 0.6;
}
.registration_choosepackage_container .maincontent .selection > ul > li .specification {
  padding: 0 0 80px 0;
}
.registration_choosepackage_container .maincontent .selection > ul > li .specification li {
  height: 25px;
  font-size: 12px;
  color: #211e17;
  opacity: 0.6;
  position: relative;
}
.registration_choosepackage_container .maincontent .selection > ul > li .specification li span {
  font-size: 12px;
  color: #192e4b;
  position: absolute;
  left: 0;
  top: 2px;
}
.registration_choosepackage_container .maincontent .selection > ul > li .common_button_item {
  width: 210px;
  position: absolute;
  bottom: 20px;
  left: 30px;
}

.registration_information_container.common_main_wrapper {
  padding: 45px 0 0 0;
}

.registration_information_container .wrapper > .content {
  margin: 0 auto;
  padding: 45px 0;
  width: 1100px;
}
.registration_information_container .wrapper > .content .form_wrapper {
  margin: 20px 0 0 0;
}

.registration_information_container .common_deposit_wrapper {
  margin: 20px 0;
  width: 760px;
}

.registration_information_container .formitem_wrapper > .el-col {
  margin: 0 0 10px 0;
  box-sizing: unset;
}

.registration_information_container .formitem_wrapper .classtype .el-col {
  width: 50%;
}

.registration_information_container .formitem_wrapper .selection_item {
  position: relative;
}
.registration_information_container .formitem_wrapper .selection_item:hover .delete {
  display: block;
}
.registration_information_container .formitem_wrapper .selection_item .delete {
  display: none;
  padding: 12px 7px;
  border: none;
  position: absolute;
  top: 1px;
  right: 30px;
  color: #c0c4cc;
}

.registration_information_container .formitem_wrapper .productsofclass {
  box-sizing: border-box;
}
.registration_information_container .formitem_wrapper .productsofclass .classselection {
  display: inline-block;
  margin: 10px 0.5%;
  width: 24%;
}
.registration_information_container .formitem_wrapper .productsofclass .common_button_item {
  display: inline-block;
  margin: 10px 0;
  width: 24%;
  vertical-align: top;
}

.registration_validation_container .common_main_wrapper {
  margin: 0 auto;
  width: 1100px;
}
.registration_validation_container .common_main_wrapper .maincontent {
  width: 50%;
}
.registration_validation_container .common_main_wrapper .maincontent .classtitle {
  margin: 0 0 30px 0;
  font-size: 14px;
}
.registration_validation_container .common_main_wrapper .maincontent .edit {
  margin: 0 0 0 15px;
}
.registration_validation_container .common_main_wrapper .description {
  margin: 30px 0;
}

.registration_paymenttable_container .maincontent {
  margin: 0 auto;
  width: 1100px;
}
.registration_paymenttable_container .maincontent .common_table_wrapper {
  padding: 30px 0 0 0;
  border: 1px solid #e3e3e3;
}

.registration_paymenttable_container .number {
  padding: 30px 0 0 0;
  text-align: center;
}

.registration_paymenttable_container .item {
  padding: 30px 0 0 0;
}

.registration_paymenttable_container .total {
  text-align: right;
}

.registration_paymenttable_container .result {
  padding: 30px 65px 0 0;
  text-align: right;
}
.registration_paymenttable_container .result .title {
  font-size: 15px;
  color: #959595;
  opacity: 0.6;
}
.registration_paymenttable_container .result .value {
  font-size: 20px;
  color: #211e17;
}

.registration_paymenttable_container .paybutton_wrapper {
  margin: 0 auto;
  padding: 60px 0 20px 0;
  width: 540px;
}
</style>
