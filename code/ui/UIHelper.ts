namespace UIHelper {
    export const SCREEN_WIDTH = 1000;

    export function separateText(text: string, line_size: number = 25): string {
        let result: string[] = [];
        let line = "";
    
        for(const word of text.split(" ")) {
            if(line.length + word.length <= line_size) {
                line += word + " ";
            } else {
                result.push(line.trim());
                line = word + " ";
            }
        }
    
        if(line) {
            result.push(line.trim());
        }
    
        return result.join("\n");
    }

    export function getItemIcon(itemID: string | number, x: number, y: number, size: number = 70, bitmap: string = "unknown"): UI.UISlotElement {
        return {
            type: "slot",
            visual: true,
            source: new ItemStack(typeof Number(itemID) === "number" ? Number(itemID) : IDRegistry.parseID(itemID as string), 1),
            x,
            y,
            size,
            bitmap
        }
    }

    export function generatePlayerInventoryBase(x: number, y: number, size: number, hotbar: { space: number } | true, transformator?: (offsetX: number, offsetY: number, index: number) => Partial<UI.IInvSlotElement>): UI.ElementSet {
        const elements: UI.ElementSet = {};
        let yEnd = 3 + (hotbar != null ? 1 : 0);

        for(let yOffset = 0; yOffset < yEnd; yOffset++) {
            for(let xOffset = 0; xOffset < 9; xOffset++) {
                const index = (yOffset * 9) + xOffset;
                let element: UI.UIInvSlotElement = {
                    type: "invSlot",
                    x: x + (xOffset * size),
                    y: y + (yOffset * size) + (yOffset == 3 ? ((hotbar && (hotbar as Scriptable).space) ?? 15) : 0),
                    size: size,
                    index: index
                }
                elements["slot_" + index] = element;

                if(transformator != null) {
                    Object.assign(element, transformator(yOffset, xOffset, index));
                }
            }
        }
        return elements;
    }
}