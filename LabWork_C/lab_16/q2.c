#include <stdio.h>
int main() {
char s[100];
int i = 0;

printf("Enter a string:\n");
fgets(s, sizeof(s), stdin);

while (s[i] != '\0' && s[i] != '\n') {
    printf("%c\n", s[i]);
    i++;
}

return 0;

}