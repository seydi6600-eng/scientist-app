pluginManagement {
    repositories {
        maven(url = "https://maven.myket.ir")
        maven(url = "https://maven.tapsell.ir") // 👈 این خط را اضافه کنید
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}

dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        maven(url = "https://maven.myket.ir")
        maven(url = "https://maven.tapsell.ir") // 👈 این خط را هم اینجا اضافه کنید
        google()
        mavenCentral()
        maven(url = "https://jitpack.io")
    }
}
rootProject.name = "daneshmand8"
include(":app")