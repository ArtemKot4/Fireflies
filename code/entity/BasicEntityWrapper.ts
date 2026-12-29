namespace Entity {
    export const wrappers: { [entityType: string]: BasicEntityWrapper } = {};

    function callWrapperMethodIfExists(entityUid: number, methodName: string, rawArgs: IArguments): void {
        const entityType = Entity.getTypeName(entityUid).split("<")[0];

        if(entityType in wrappers) {
            const wrapper = wrappers[entityType];
            if(methodName in wrapper) {
                (wrapper[methodName] as Function).apply(wrapper, rawArgs);
            }
        }
    }
    const supportsCallbackRoots = ["Interact", "Added", "AddedLocal", "Removed", "RemovedLocal", "Death", "PickUpDrop"]; //it starts with Entity in callback register
    
    for(const root of supportsCallbackRoots) {
        const methodName = "on" + root;

        Callback.addCallback("Entity" + root, function() {
            callWrapperMethodIfExists(arguments[0], methodName, arguments);
        });
    }

    Callback.addCallback("EntityHurt",  function(_, entityUid: number) {
        callWrapperMethodIfExists(entityUid, "onHurt", arguments);
    });
}

abstract class BasicEntityWrapper {
    public constructor(protected entityType: string) {
        Entity.wrappers[this.entityType] = this;
    }

    public getEntityType(): string {
        return this.entityType;        
    }

    public onInteract?(entityUid: number, playerUid: number, coords: Vector): void;
    public onAdded?(entityUid: number): void;
    public onAddedLocal?(entityUid: number): void;
    public onHurt?(attackerUid: number, entityUid: number, damageValue: number, damageType: Entity.DamageSource, armorReducesDamage: boolean): void;
    public onRemoved?(entityUid: number): void;
    public onRemovedLocal?(entityUid: number): void;
    public onDeath?(entityUid: number, attackerUid: number, damageType: Entity.DamageSource): void;
    public onPickUpDrop?(entityUid: number, dropEntityUid: number, item: ItemInstance, count: number): void;
}