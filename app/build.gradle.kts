
import java.util.Properties
import java.io.FileInputStream

plugins {
    alias(libs.plugins.android.application)
}

val keystorePropsFile = rootProject.file("release.properties")
val keystoreProps = Properties()

if (keystorePropsFile.exists()) {
    FileInputStream(keystorePropsFile).use {
        keystoreProps.load(it)
    }
}

val hasValidSigningProps =
    keystorePropsFile.exists() &&
    listOf(
        "storeFile",
        "storePassword",
        "keyAlias",
        "keyPassword"
    ).all { key ->
        !keystoreProps.getProperty(key).isNullOrBlank()
    }

android {
    namespace = "com.daneshmandd.daneshmand8"
    compileSdk = 36

    lint {
        checkReleaseBuilds = false
    }

    signingConfigs {
        if (hasValidSigningProps) {
            create("release") {
                storeFile = rootProject.file(keystoreProps.getProperty("storeFile"))
                storePassword = keystoreProps.getProperty("storePassword")
                keyAlias = keystoreProps.getProperty("keyAlias")
                keyPassword = keystoreProps.getProperty("keyPassword")
            }
        }
    }

    defaultConfig {
        applicationId = "com.daneshmandd.daneshmand8"
        minSdk = 25
        targetSdk = 36
        versionCode = 9
        versionName = "1.9"

        addManifestPlaceholders(
            mapOf(
                "TapsellMediationAppKey" to "rtsggqhofgofaasirrodpsooebpbljrcnjlgnhmnkrrpsgmemmaigklpffridrgjijtmbn"
            )
        )

        vectorDrawables {
            useSupportLibrary = true
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    buildTypes {
    release {
        if (hasValidSigningProps) {
            signingConfig = signingConfigs.getByName("release")
        }
        isMinifyEnabled = false
        proguardFiles(
            getDefaultProguardFile("proguard-android-optimize.txt"),
            "proguard-rules.pro"
        )
    }
}

    buildFeatures {
        viewBinding = true
    }

    packaging {
        resources {
            excludes.add("/META-INF/{AL2.0,LGPL2.1}")
            excludes.add("META-INF/kotlinx_coroutines_core.version")
            pickFirsts.add("META-INF/kotlin-project-structure-metadata.json")
        }
    }
}

configurations.all {
    resolutionStrategy {
        force("androidx.core:core-ktx:1.9.0")
        force("androidx.core:core:1.9.0")
    }
}

dependencies {
    implementation(libs.androidx.appcompat)
    implementation(libs.androidx.constraintlayout)
    implementation(libs.android.material)
    implementation(libs.androidx.startup.runtime)
    implementation(libs.androidx.interpolator)

    // کتابخانه پرداخت کافه‌بازار
    implementation("com.github.cafebazaar.Poolakey:poolakey:2.2.0")

    implementation("ir.tapsell:tapsell:1.4.0-alpha04")
    implementation("ir.tapsell.mediation.adapter:legacy:1.4.0-alpha04")
}
