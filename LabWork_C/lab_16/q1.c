#include <stdio.h>
int main() {
    char s[100];
    int i = 0, count = 0;
    printf("Enter a string:\n");
    fgets(s, sizeof(s),stdin);

    while (s[i] != '\0' && s[i] != '\n') {
        count++;
        i++;
    }

    printf("Number of characters = %d", count);
    return 0;
}