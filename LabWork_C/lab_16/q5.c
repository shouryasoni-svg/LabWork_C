#include <stdio.h>

int main() {
    char str[100], temp;
    int i, j = 0;

    printf("Enter a string: ");
    fgets(str, sizeof(str), stdin);

    while (str[j] != '\0' && str[j] != '\n') {
        j++;
    }

    j--;

    for (i = 0; i < j; i++, j--) {
        temp = str[i];
        str[i] = str[j];
        str[j] = temp;
    }

    printf("Reversed string = %s", str);

    return 0;
}