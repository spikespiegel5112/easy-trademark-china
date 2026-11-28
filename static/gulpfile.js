const gulp = require('gulp');
// const babel = require('gulp-babel'); //
// const concat = require('gulp-concat'); //
// const uglify = require('gulp-uglify'); // js
const sass = require('gulp-sass'); // scc
// const htmlmin = require('gulp-htmlmin'); //html
// const watch = require('gulp-watch');//
// const connect = require('gulp-connect'); //
// const imagemin = require('gulp-imagemin'); //
const postcss = require('gulp-postcss');
const sourcemaps = require('gulp-sourcemaps');
const autoprefixer = require('autoprefixer');
const del = require('del'); //
// const minifyCSS = require('gulp-minify-css'); //css


gulp.task('js', async () => {
  await gulp.src('./src/js/*.js')
  // .pipe(babel({
  // presets: ['@babel/env']
  // }))
  // .pipe(uglify())
	  .pipe(gulp.dest('./dist/js'))
  // .pipe(connect.reload())
});

gulp.task("sass", async () => {
  await gulp.src('./src/sass/*.scss')
	  .pipe(sass().on('error', sass.logError))
	  .pipe(gulp.dest('./src/css'))
});

gulp.task("css", async () => {
  await gulp.src(['./src/css/*.css'])
  // .pipe(concat('index.css'))
  // .pipe(minifyCSS({keepBreaks: true}))
	  .pipe(gulp.dest('./dist/css'))
  // .pipe(connect.reload())
});


gulp.task('image', async () => {
  await gulp.src('./src/images/**/*')
  // .pipe(imagemin())
	  .pipe(gulp.dest('./dist/images'))
});

gulp.task('assets', async () => {
  await gulp.src(['./src/assets/**/*'])
	  .pipe(gulp.dest('./dist/assets'))
});

gulp.task('font', async () => {
  await gulp.src(['./src/font/**/*'])
	  .pipe(gulp.dest('./dist/font'))
});

gulp.task('others', async () => {
  await gulp.src(['./src/assets/*', './src/fonts/*'])
	  .pipe(gulp.dest('./dist/'))
});

// html
gulp.task('html', async () => {
  await gulp.src('./src/*.html')
  // .pipe(htmlmin({collapseWhitespace: true}))
	  .pipe(gulp.dest('./dist/'))
  // .pipe(connect.reload())

});

gulp.task('clean', async () => {
  await del(['dist/*']);
});

//，
gulp.task('watch', function () {
  gulp.watch('./src/sass/*.scss', gulp.series('sass'));
  // gulp.watch('./src/css/*.css', gulp.series('css'));
  // gulp.watch('./src/js/*.js', gulp.series('js'));
  // gulp.watch('./src/index_homepage.html', gulp.series('html'));
  // gulp.watch('./src/images/*', gulp.series('image'))
});
//
// gulp.task('start', gulp.series(gulp.parallel('myWatch', 'connect')));
//
gulp.task('dist', gulp.series('clean', 'html', 'sass', 'css', 'js', 'image', 'assets', 'font'));
