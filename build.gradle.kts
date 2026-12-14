buildscript {
    repositories {
        google()
        mavenCentral()
    }
    dependencies {
        // برگرداندن به نسخه اولیه خودتان (چون در کش گوشی موجود است)
        classpath("org.jetbrains.kotlin:kotlin-gradle-plugin:2.3.21")
        
        // خط R8 را کاملا حذف کن (چون آفلاین است و دانلود نمی‌شود)
    }
}

plugins {
    alias(libs.plugins.android.application) apply false
    alias(libs.plugins.android.library) apply false
}

tasks.register<Delete>("clean") {
    delete(rootProject.layout.buildDirectory)
}