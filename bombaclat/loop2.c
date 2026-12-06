#include <stdio.h>
int main(){
    int i;
    for(int i=2; i <= 50; i = i + 2){  // i = i + 2 can also be written as i += 2 
        printf("%d ", i);
    }
    return 0;
}