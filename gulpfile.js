var gulp = require('gulp'),
    addStream = require('add-stream'),
    $ = require('gulp-load-plugins')();

var dir = {
    src: './src',
    dist: './dist'
};

var env = 'local';

gulp.task('clean', function () {
    return gulp.src([dir.dist + '/*'], { read: false })
        .pipe($.clean());
});

gulp.task('js', function () {
    return gulp.src([dir.src + '/**/*.js'])
        .pipe($.jshint())
        .pipe($.jshint.reporter('jshint-stylish'))
        .pipe($.concat('angular-sortable-table.js'))
        .pipe($.ngAnnotate())
        .pipe($.size())
        .pipe(gulp.dest(dir.dist));
});

gulp.task('css', function () {
    return gulp.src([dir.src + '/**/*.css'])
        .pipe($.concat('styles.css'))
        .pipe(gulp.dest(dir.dist));
});

gulp.task('images', function () {
    return gulp.src([dir.src + '/images/*.png'])
        .pipe(gulp.dest(dir.dist + '/images/'));
});

gulp.task('watch', function () {
    gulp.watch([dir.src + '/**/*.*'], gulp.task('default'));
});

gulp.task('default',
    gulp.series(
        'clean', 'images',
        'css', 'js',
        'watch'
    )
);

gulp.task('build',
    gulp.series(
        'clean', 'images',
        'css', 'js'
    )
);