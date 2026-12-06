#include <stdio.h>
#include <string.h>

int main() {
    char date[20];
    scanf("%s", date);             
    int len = strlen(date);
    if (len == 10 && date[2] == '/' && date[3] == '0' && date[4] == '4' && date[5] == '/') {
        printf("%.2s-Apr-%s\n", date, date + 6);  
    } else {
        printf("Date is not in dd/04/yyyy format\n");
    }
    return 0;
}