# Tutorial

Common usage scenarios are listed below.

## 1. Real square root

1. Enter a number, e.g. `9`.
2. Select Real mode.
3. Click "Calculate".

Expected result: `3`.

## 2. Complex square root

1. Enter a negative number, e.g. `-9`.
2. Select Complex mode.
3. Click "Calculate".

Expected result: a value containing `i`.

## 3. High precision

1. Enter `2`.
2. Set precision to `80`.
3. Click "Calculate".

The result is computed with the specified number of significant digits.

## 4. Comma as decimal separator

The app accepts a comma as a decimal separator:

- Input `2,25` -- result `1.5`

## 5. Add a language via import

1. Click "Import language JSON" button next to the language selector.
2. Choose a localization JSON file from your computer.
3. The file is validated to ensure it has all required translation keys.
4. If valid, the new language appears in the list and becomes active immediately, without restart.
5. The imported language is saved and will be available after restarting the app.

**Note**: If the JSON file is missing required keys or has invalid values, an error message will be displayed explaining what needs to be fixed.

## Screenshots

Main screen:

![Main screen](../../assets/main.png)

Complex mode:

![Complex mode](../../assets/complex.png)

Empty input error:

![Empty input error](../../assets/error-empty.png)
