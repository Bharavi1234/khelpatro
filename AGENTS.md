# Project: Cricket Scorecard + Calendar App

## Tech stack
- Kotlin, Jetpack Compose, Material 3
- MVVM + Repository pattern
- Room for local DB
- Retrofit + OkHttp for networking
- Navigation Compose

## Rules
- No hardcoded API keys — read from BuildConfig.RAPID_API_KEY
- All network calls return Result<T>, never throw raw exceptions to UI
- All Composables are stateless; state lives in ViewModels
- Use kotlinx.coroutines, no RxJava
- Min SDK 26, target SDK 34

## App structure (packages)
- ui/ (screens, components, theme)
- data/ (models, api, db, repository)
- viewmodel/
- util/