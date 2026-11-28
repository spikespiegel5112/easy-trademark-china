(function ($) {
    var mockData = {
        "country": [{
            "id": "France",
            "name": "France"
        }, {
            "id": "USA",
            "name": "USA"
        }],
        "classes": [{
            "id": 1,
            "name": "class1",
            "products": [{
                "id": "3",
                "name": "class11"
            }]
        }, {
            "id": 2,
            "name": "class2",
            "products": [{
                "id": "4",
                "name": "class22"
            }, {
                "id": "6",
                "name": "class222"
            }]
        }, {
            "id": 5,
            "name": "class33",
            "products": null
        }],
    }

    var mockFormData = {
        "owner": "trdwadwa",
        "address": "dwadwa",
        "zip": "1421",
        "city": "shanghai",
        "country": "France",
        "phone": "512342",
        "email": "test@test.com",
        "passport": ["54"],
        "logo_container": {
            "name": "dwad",
            "name_cn": "fwadaw",
            "brand": [],
            "3d": [],
            "latin": [],
            "chinese": []
        },
        "class_container": {
            "class1": {
                "class_level1": "1",
                "product_container1": {
                    "product1": {
                        "class_level2": "3"
                    },
                    "add_product": "Add Product"
                }
            },
            "class2": {
                "class_level1": "2",
                "product_container2": {
                    "product1": {
                        "class_level2": "6"
                    },
                    "product2": {
                        "class_level2": "4"
                    },
                    "add_product": "Add Product"
                }
            },
            "add_class": "Add Class"
        }
    }

    window.onload = function () {
        var checkClass = function (rule, value, callback) {
            // debugger
            if (!value) {
                return callback(new Error('Classtype is required'));
            }

        };
        var checkProductionOfClass = function (rule, value, callback) {
            // debugger
            if (!value) {
                return callback(new Error('Production is required'));
            }

        };
        var app = new Vue({
            el: '#app',
            data: function () {
                return {
                    message: 'Hello Vue!',
                    getFormDataRequest: '/trademark/api/get.json',
                    submitFormDataRequest: '/trademark/api/post.json',
                    fileUploaderRequest: 'http://local.antisony.org/jsonapi/node/trademark/field_passport',
                    formData: {
                        name: '',
                        address: '',
                        zipCode: '',
                        country: '',
                        city: '',
                        phone: '',
                        email: '',
                        idDocument: 'aaa',
                        brandName: '',
                        brandNameChs: '',
                        brandImages: ['aaa'],
                        classList: [{
                            classType: '',
                            //productionIdList
                            productsList: [{
                                id: ''
                            }]
                        }],
                        originalApplyDoc: 'ccc',
                        exhibitionCertificate: 'bbb'

                    },
                    rules: {
                        name: [{
                            required: true,
                            message: 'Name of the trademark applicant is required'
                        }],
                        address: [{
                            required: true,
                            message: 'Your address is required'
                        }],
                        zipCode: [{
                            required: true,
                            message: 'Zip code is required'
                        }],
                        country: [{
                            required: true,
                            message: 'Please choose your country'
                        }],
                        city: [{
                            required: true,
                            message: 'City is required'
                        }],
                        phone: [{
                            required: true,
                            message: 'Your phone number is required'
                        }],
                        email: [{
                            required: true,
                            message: 'Your email address is required'
                        }],
                        brandName: [{
                            required: true,
                            message: 'Name of the brand is required'
                        }],
                        brandNameChs: [{
                            required: true,
                            message: 'Name of the brand in Chinese is required'
                        }],
                        brandImages: [{
                            required: true,
                            message: 'dsadsadsadsa is required'
                        }],
                        classRules: [{
                            required: true,
                            message: 'Please choose a class'
                        }],
                        productsOfClassRules: [{
                            required: true,
                            message: 'Please choose a product'
                        }],
                        originalApplyDoc: [{
                            required: false,
                        }],
                        exhibitionCertificate: [{
                            required: false,
                        }],

                    },
                    uploadHeaders:{
                        'Content-Type':'application/octet-stream',
                        'Content-Disposition':'file; filename="filename.txt"'
                    },
                    fileList1: [],
                    priorityRightFlag: false,
                    depositList: [{
                        name: 'Brand logo',
                        iconUrl: 'images/information/Icon-brand@2x.png'
                    }, {
                        name: '3D Images',
                        iconUrl: 'images/information/Icon-3d@2x.png'
                    }, {
                        name: 'Latin character logo',
                        iconUrl: 'images/information/Icon-Aa@2x.png'
                    }, {
                        name: 'Chinese character logo',
                        iconUrl: 'images/information/Icon-Chinese@2x.png'
                    }],
                    depositActiveIndex: 0,
                    countryDictionary: [],
                    classData: [],
                    classDictionary: []
                }
            },
            mounted: function () {
                console.log(mockData)
                this.getDictionaryData();
                this.getFormData();
                this.getSessionToken();
            },
            methods: {
                getSessionToken:function(){
                    var that=this;
                    $.get(Drupal.url('session/token')).done(function (data) {
                        console.log(data)
                        this.sessionToken=data
                        that.uploadHeaders['X-CSRF-Token']=this.sessionToken
                    });
                },
                getDictionaryData: function () {
                    this.classDictionary = mockData.classes
                    this.countryDictionary = mockData.country
                    console.log(this.countryData)
                },
                getFormData: function () {
                    var that = this;
                    $.get(this.getFormDataRequest, function (data, status) {
                        console.log('data+++++', data)
                        if (status === 'success') {
                            that.formData = data.data.data
                            console.log('that.formData+++', that.formData)

                        }
                    })
                    setTimeout(function () {
                        this.formData = that.formData
                        console.log('that.formData+++', that.formData)
                        console.log('this.formData++++', this.formData)
                    }, 5000)

                },
                removeEmptySegment(data) {
                    var reuslt = {}
                    for (item in data) {
                        if (data[item] !== '' && !!data[item]) {
                            reuslt[item] = data[item]
                        }
                    }
                    return reuslt
                },
                submit: function () {
                    console.log(this.formData)
                    

                    var submitData = this.removeEmptySegment(this.formData)
                    // debugger
                    var that = this;
                    this.$refs['infomationForm'].validate(function (valid) {
                        console.log('begin')
                        if (valid) {
                            console.log('vaild')
                            
                            $.ajax({
                                type: 'POST',
                                url: that.submitFormDataRequest,
                                contentType: 'application/json',
                                headers: {
                                    Accept: "application/json; charset=utf-8"
                                },
                                dataType: 'json',
                                data: JSON.stringify(submitData),
                                success: function (data) {
                                    console.log(data)
                                    if (data.status === 200) {
                                        window.location.href = "/registration/validation";
                                    }
                                },
                                faild: function (error) {
                                    console.log('error')
                                    // location.href = '../src/registration_validation.html'
                                }
                            })
                        }
                        // location.href = '../src/registration_validation.html'

                    });
                },
                handlePreview: function () {

                },
                handleRemove: function () {

                },
                beforeRemove: function () {

                },
                handleExceed: function () {

                },
                checkPriority: function (data) {
                    console.log(data)
                },
                chooseDeposit(index) {
                    console.log(index)
                    this.depositActiveIndex = index
                },
                addClass(data) {
                    console.log('addClass', data)

                    this.formData.classList.push({
                        classType: '',
                        productsList: [{
                            id: ''
                        }]
                    })
                    this.rules.classRules.push({
                        required: true,
                        message: 'Please choose a class'
                    })
                },
                addProduct(index) {
                    console.log('addProduct', index)
                    var length = this.formData.classList.length
                    this.formData.classList[index].productsList.push({
                        id: ''
                    })
                    this.rules.productsOfClassRules.push({
                        required: true,
                        message: 'Please choose a product'
                    })
                },

                chooseClass: function (classIndex) {
                    this.formData.classList[classIndex].productsList[0].id = ''
                    this.formData.classList[classIndex].productsList.splice(1, this.formData.classList[classIndex].productsList.length - 1)
                },
                getProductionList: function (id) {
                    var result = []

                    for (index in this.classDictionary) {
                        if (this.classDictionary[index].id === id) {
                            result = this.classDictionary[index].products
                        }
                    }
                    return result
                },
                deleteClass: function (index1) {
                    // debugger
                    if (this.formData.classList.length > 1) {
                        this.formData.classList.splice(index1, 1)
                    }else{
                        this.$message('In this purchase should have at least one class');
                    }
                },
                deleteProduct: function (index1, index2) {
                    // debugger
                    if (this.formData.classList[index1].productsList.length > 1) {
                        this.formData.classList[index1].productsList.splice(index2, 1)
                    }else{
                        this.$message('In this class should have at least one product');
                    }
                }
            }

        })
    }
})(jQuery);