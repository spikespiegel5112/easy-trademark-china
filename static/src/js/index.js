(function ($) {
    $(function () {

        var dropDownMenu = function () {
            var dropMenuEl = $('.common_dropmenu_wrapper');
            var selectionArrEl = dropMenuEl.find('.selection li');
            var toggleEl = dropMenuEl.find('.toggle');
            var chosenData = selectionArrEl[0].childNodes[1].text;

            console.log('aaa', selectionArrEl[0].childNodes[1]);
            console.log('bbb', selectionArrEl[0].childNodes[1]);
            console.log('ccc', toggleEl[0].childNodes);

            toggleEl[0].childNodes[3].textContent = chosenData;

            console.log(toggleEl);

            toggleEl.click(function (e) {
                dropMenuEl.find('.selection ul').toggleClass('active')
            })
        };
        var icheck = function () {
            $('input').iCheck({
                checkboxClass: 'icheckbox_square-red',
                radioClass: 'iradio_square-red',
                increaseArea: '20%' // optional
            });
        };
        var modal = function () {
            var modalEl = $('.common_modal_container');

            modalEl.find('.close').click(function () {
                modalEl.removeClass('active')
            })
        };

        var chosen = function () {
            var config = {
                '.common_select_item': {
                    disable_search_threshold: 10,
                    width: 'auto'
                },
                '.chosen-select-deselect': {
                    allow_single_deselect: true
                },
                '.chosen-select-no-single': {
                    disable_search_threshold: 10
                },
                '.chosen-select-no-results': {
                    no_results_text: 'Oops, nothing found!'
                },
                '.chosen-select-rtl': {
                    rtl: true
                },
                '.chosen-select-width': {
                    width: '95%'
                }
            };
            for (var selector in config) {
                if (selector === '.common_select_item') {
                    // $(selector).chosen();
                    // $(selector).chosen(config[selector]);

                }
            }

        };

        var homepageSwiper = function () {

            var myhomepageSwiper = new Swiper('.index_homepage_container .clientsay .maincontent', {
                slidesPerView: 'auto',
                // spaceBetween: 30,

                breakpoints: {
                    768: {
                        centeredSlides: true,
                        pagination: {
                            el: '.swiper-pagination'
                        },
                    },
                    simulateTouch: true
                },
                simulateTouch: false
            });
        }

        var choosePackage = function () {
            var swiper = new Swiper('.registration_choosepackage_container .swiper-container', {
                slidesPerView: 'auto',
                breakpoints: {
                    768: {
                        centeredSlides: true,
                        pagination: {
                            el: '.swiper-pagination'
                        },

                    },
                    simulateTouch: true
                },
                simulateTouch: false
            });
        }

        var menu = function () {
            const node = document.querySelector(".common_menu_wrapper");

            $('.common_mobileheader_container .menu').click(function (e) {
                console.log('aaa')
                $('body').toggleClass('show-menu')
                // $('.common_select_item>a').dropdown()
            })
            $('.common_menu_wrapper .close').click(function () {
                $('body').toggleClass('show-menu')
            })

            $('.show-menu .common_main_container').click(function () {
                $('body').removeClass('show-menu')
            })


        }

        var searchBar = function () {
            var mobileHeaderEl = $('.common_mobileheader_container')
            mobileHeaderEl.find('.main .search').click(function () {
                mobileHeaderEl.find('.searchbar').addClass('active')
            })
            mobileHeaderEl.find('.cancel').click(function () {
                mobileHeaderEl.find('.searchbar').removeClass('active')
            })
        }

        var dashboard = function () {
            console.log('dashboard')
            $('.common_responsesivetable_wrapper .operation .trigger .common_button_item').on('click', function (e) {
                // debugger
                e.stopPropagation();
                $(this).parent().parent().addClass('active')
                // console.log('aaa')
                $('body').addClass('modalopen')
            })
            // $('.common_responsesivetable_wrapper .operation .trigger .common_button_item').click()
            $('.common_responsesivetable_wrapper .operation .trigger').on('click', function () {
                $(this).parent().removeClass('active')
                // console.log('bbb')
            })

        }

        var trademarkOperator = function () {
            var app = new Vue({
                el: '#app',
                data: function () {
                    return {
                        message: 'Hello Vue!',
                        formData: {
                            causeOfRejection: ''
                        },
                        rules: {
                            causeOfRejection: [{
                                required: true,
                            }]
                        }
                    }
                },
                mounted: function () {
                    // alert('sss')
                    dashboard()
                    chosen()
                    searchBar()
                    menu()
                    $('.dashboard_main_container .information .edit').click(function () {
                        $('.common_modal_container.editpersonalinfo').addClass('active')
                    })
                    this.makeDecision()

                },
                methods: {
                    submit: function () {
                        this.$refs['editUserProfile'].validate(function (valid) {
                            if (valid) {
                                alert('submit!');

                            } else {
                                console.log('error submit!!');
                                return false;
                            }
                        });
                    },
                    close: function () {
                        $('.common_modal_container').removeClass('active')
                    },
                    makeDecision: function () {
                        $('.common_statusselect_item .dropdown-menu li').click(function () {
                            var className = $(this).attr('class')
                            if (className === 'rejected') {
                                $('.valiadteinformation').addClass('active')
                            }
                        })
                    }
                }

            })
        }

        var trademarkUser = function () {
            var app = new Vue({
                el: '#app',
                data: function () {
                    return {
                        message: 'Hello Vue!',
                        formData: {
                            name: '',
                            address: '',
                            zipcode: '',
                            country: '',
                            city: ''

                        },
                        rules: {
                            name: [{
                                required: true,
                            }],
                            address: [{
                                required: true,
                            }],
                            zipcode: [{
                                required: true,
                            }],
                            country: [{
                                required: true,
                            }],
                            city: [{
                                required: true,
                            }],
                            phone: [{
                                required: true,
                            }]
                        },
                        cityList: [{
                            name: 'aaa',
                            value: '111'
                        }, {
                            name: 'bbb',
                            value: '222'
                        }],
                        countryList: [{
                            name: 'aaa',
                            value: '111'
                        }, {
                            name: 'bbb',
                            value: '222'
                        }]
                    }
                },
                mounted: function () {
                    // alert('sss')
                    dashboard()
                    chosen()
                    searchBar()
                    menu()
                    $('.dashboard_main_container .information .edit').click(function () {
                        $('.common_modal_container.editpersonalinfo').addClass('active')
                    })
                    $('.dashboard_main_container .editpersonalinfo .close').click(function () {
                        $('.common_modal_container.editpersonalinfo').removeClass('active')
                    })
                },
                methods: {
                    submit: function () {
                        this.$refs['editUserProfile'].validate(function (valid) {
                            if (valid) {
                                alert('submit!');

                            } else {
                                console.log('error submit!!');
                                return false;
                            }
                        });
                    },
                    close: function () {
                        $('.common_modal_container').removeClass('active')
                    }
                }

            })
        }

        var chooseLanguage = function () {
            var selectionEl = $('.common_dropmenu_wrapper.languageswitcher')
            selectionEl.find('.dropdown-menu li').click(function (e) {
                var text = $(this).text().trim()
            })
            var languageElList = $('.languageswitcher .language-switcher-language-url .links li')
            var elementList = []
            console.log(languageElList)
            for (var i = 0; i < languageElList.length; i++) {
                var elementString = "<li class='" + languageElList[i].className + "'><a href='" + languageElList[i].childNodes[0] + "'>" + languageElList[i].innerText + "</a></li>"
                // var elementString = $('<li></li>').addClass(languageElList[i].className)
                // elementString.append('<a>' + languageElList[i].innerText + '</a>').text()
                elementList.push(elementString)
            }
            $.each(elementList, function (index2) {
                console.log(selectionEl.find('.dropdown-menu'))
                selectionEl.find('.dropdown-menu').append(elementList[index2])
            })
            console.log(selectionEl.find('.dropdown-menu'))
        }

        var main = function () {
            var pageClassNameDictionary = ['index_homepage_container', 'dashboard_trademarkoperator_container', 'dashboard_trademarkuser_container', 'registration_choosepackage_container'];
            var checkPage = function () {
                for (var i = 0; i < pageClassNameDictionary.length; i++) {
                    if ($('.common_main_container').hasClass(pageClassNameDictionary[i])) {
                        return pageClassNameDictionary[i]
                    }
                }
            };

            searchBar()
            menu()
            chooseLanguage()
            modal();

            console.log('checkPage()++++', checkPage())

            switch (checkPage()) {
                case 'index_homepage_container':

                    homepageSwiper();
                    break;

                case 'registration_choosepackage_container':
                    choosePackage()
                    break;
                case 'dashboard_trademarkoperator_container':
                    dashboard()
                    trademarkOperator()
                    break;
                case 'dashboard_trademarkuser_container':

                    trademarkUser()
                    break;
                default:
                    return;
            }
        };




        main()
    })

})(jQuery);