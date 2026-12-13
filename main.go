package main

import (
	"fmt"
	"syscall/js"
)

func main() {
	fmt.Println("wimg")
	js.Global().Set("getMatrix", js.FuncOf(getMatrix))
	select {}
}

func getMatrix(this js.Value, args []js.Value) interface{} {
	data := args[0]
	fmt.Println(data)
	// TODO: uint8 dizisi olarak resmin pikslleri alınacak
	return nil
}
